import { database, saveAnswers, saveReview } from "../../server/db.js";
import {
  EMAIL,
  isSameSite,
  oneLine,
  readJson,
  reply,
} from "../../server/http.js";
import { sendToMe } from "../../server/mail.js";

/**
 * Cloudflare Pages Function: sends the Contact and Training forms to my inbox.
 * Settings (Workers & Pages > project > Settings > Variables and secrets):
 *   SMTP_USER  the Gmail address that sends
 *   SMTP_PASS  its Google "app password" (as a Secret), not the normal password
 *   CONTACT_TO where to receive the messages (optional, SMTP_USER by default)
 * With a D1 database bound as DB, the dashboard (/admin) also keeps them, and
 * the forms made in the dashboard work too.
 */
const FORMS = {
  contact: {
    type: "client",
    title: "Contact",
    subject: (f) => `Portfolio: ${f.subject}`,
    contact: "email",
    fields: {
      name: { label: "Name", max: 80 },
      email: { label: "Email", max: 120, email: true },
      subject: { label: "Subject", max: 150 },
      message: { label: "Message", max: 5000, long: true },
    },
  },
  training: {
    type: "student",
    title: "Online classes",
    subject: (f) => `Training request: ${f.name} (${f.school})`,
    contact: "contact",
    fields: {
      name: { label: "Name", max: 80 },
      contact: { label: "WhatsApp or email", max: 120 },
      school: { label: "School", max: 60 },
      level: { label: "Level", max: 60 },
      goal: { label: "Goal", max: 80 },
      message: { label: "Message", max: 1000, optional: true, long: true },
    },
  },
  workshop: {
    type: "workshop",
    title: "Workshop",
    subject: (f) => `WORKSHOP: ${f.name}`,
    contact: "contact",
    fields: {
      name: { label: "Name", max: 80 },
      contact: { label: "WhatsApp or email", max: 120 },
      message: { label: "Question", max: 1000, optional: true, long: true },
    },
  },
  // Becomes a hidden testimonial, not a person
  review: {
    subject: (f) => `New review: ${f.name}`,
    fields: {
      name: { label: "Name", max: 80 },
      role: { label: "Who", max: 120 },
      text: { label: "Review", max: 1000, long: true },
      consent: { label: "Can be shown", max: 3, options: ["yes"] },
    },
  },
};

// Slows down repeated sending from one address. Memory only, so best effort.
// Students of one school often share an address, so not too strict.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 20;
const recent = new Map();
const tooMany = (ip) => {
  const now = Date.now();
  if (recent.size > 1000) recent.clear();
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.set(ip, [...times, now]);
  return times.length >= MAX_PER_WINDOW;
};

/** A form made in the dashboard, in the same shape as the ones above. */
const findCustomForm = async (db, id) => {
  const row = await db
    ?.prepare(
      "SELECT data FROM items WHERE id = ? AND kind = 'form' AND published = 1",
    )
    .bind(id)
    .first();
  if (!row) return null;
  const { title, type, questions } = JSON.parse(row.data);
  const fields = {
    name: { label: "Name", max: 80 },
    contact: { label: "WhatsApp or email", max: 120 },
  };
  for (const question of questions) {
    fields[`q-${question.id}`] = {
      label: question.label,
      max: question.type === "long" ? 5000 : 300,
      long: question.type === "long",
      optional: !question.required,
      options: question.type === "choice" ? question.options : undefined,
    };
  }
  return {
    type,
    title,
    subject: (f) => `${title}: ${f.name}`,
    contact: "contact",
    fields,
  };
};

/** Returns the clean values, or null if something is missing or too long. */
const readFields = (fields, body) => {
  const values = {};
  for (const [key, rule] of Object.entries(fields)) {
    const raw = body[key] ?? "";
    if (typeof raw !== "string") return null;
    const value = rule.long ? raw.trim() : oneLine(raw);
    if (!value && !rule.optional) return null;
    if (value.length > rule.max) return null;
    if (rule.email && !EMAIL.test(value)) return null;
    if (value && rule.options && !rule.options.includes(value)) return null;
    values[key] = value;
  }
  return values;
};

/** Runs one way of keeping the message. A failure must not stop the other. */
const attempt = async (name, action) => {
  try {
    await action();
    return true;
  } catch (error) {
    console.error(`${name} failed:`, error.message);
    return false;
  }
};

export const onRequest = async ({ request, env }) => {
  if (request.method !== "POST") return reply(405, "method", { Allow: "POST" });
  if (!isSameSite(request)) return reply(403, "origin");

  const body = await readJson(request);
  if (!body) return reply(400, "json");

  // Hidden field that people never see: only robots fill it in
  if (body.website) return reply(200);

  // Without the database, the forms still arrive by email
  const db = await database(env).catch((error) => {
    console.error("Database:", error.message);
    return null;
  });
  const form = Object.hasOwn(FORMS, body.form)
    ? FORMS[body.form]
    : body.form === "custom" && typeof body.id === "string"
      ? await findCustomForm(db, body.id)
      : null;
  const values = form && readFields(form.fields, body);
  if (!values) return reply(400, "fields");
  if (tooMany(request.headers.get("CF-Connecting-IP"))) {
    return reply(429, "limit");
  }

  const contact = values[form.contact] ?? "";
  const answers = Object.entries(form.fields)
    .filter(([key]) => values[key])
    .map(([key, { label, long }]) => ({ label, value: values[key], long }));

  const [saved, sent] = await Promise.all([
    db &&
      attempt("Saving", () =>
        form === FORMS.review
          ? saveReview(db, values)
          : saveAnswers(db, {
              type: form.type,
              name: values.name,
              contact,
              form: form.title,
              answers,
            }),
      ),
    attempt("Email", () =>
      sendToMe(env, {
        subject: form.subject(values),
        replyTo: EMAIL.test(contact) ? contact : undefined,
        text: answers
          .map(({ label, value, long }) =>
            long ? `\n${label}:\n${value}` : `${label}: ${value}`,
          )
          .join("\n"),
      }),
    ),
  ]);
  return saved || sent ? reply(200) : reply(502, "send");
};
