import { sendMail } from "../../server/smtp.js";

/**
 * Cloudflare Pages Function: sends the Contact and Training forms to my inbox.
 * Settings (Workers & Pages > project > Settings > Variables and secrets):
 *   SMTP_USER  the Gmail address that sends
 *   SMTP_PASS  its Google "app password" (as a Secret), not the normal password
 *   CONTACT_TO where to receive the messages (optional, SMTP_USER by default)
 */
const FORMS = {
  contact: {
    subject: (f) => `Portfolio: ${f.subject}`,
    replyTo: "email",
    fields: {
      name: { label: "Name", max: 80 },
      email: { label: "Email", max: 120, email: true },
      subject: { label: "Subject", max: 150 },
      message: { label: "Message", max: 5000 },
    },
  },
  training: {
    subject: (f) => `Training request: ${f.name} (${f.school})`,
    replyTo: "contact",
    fields: {
      name: { label: "Name", max: 80 },
      contact: { label: "WhatsApp or email", max: 120 },
      school: { label: "School", max: 60 },
      level: { label: "Level", max: 60 },
      goal: { label: "Goal", max: 80 },
      message: { label: "Message", max: 1000, optional: true },
    },
  },
  workshop: {
    subject: (f) => `WORKSHOP: ${f.name}`,
    replyTo: "contact",
    fields: {
      name: { label: "Name", max: 80 },
      contact: { label: "WhatsApp or email", max: 120 },
      message: { label: "Question", max: 1000, optional: true },
    },
  },
};

// Plain characters only, so an address is always safe in a mail header
const EMAIL = /^[\w.!#$%&'*+/=?^`{|}~-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/;
const oneLine = (text) => text.replace(/\s+/g, " ").trim();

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

/** Returns the clean values, or null if something is missing or too long. */
const readFields = (fields, body) => {
  const values = {};
  for (const [key, rule] of Object.entries(fields)) {
    const raw = body[key] ?? "";
    if (typeof raw !== "string") return null;
    const value = key === "message" ? raw.trim() : oneLine(raw);
    if (!value && !rule.optional) return null;
    if (value.length > rule.max) return null;
    if (rule.email && !EMAIL.test(value)) return null;
    values[key] = value;
  }
  return values;
};

const reply = (status, error, headers) =>
  Response.json(error ? { ok: false, error } : { ok: true }, {
    status,
    headers,
  });

const isSameSite = (request) => {
  try {
    return (
      new URL(request.headers.get("Origin")).host === new URL(request.url).host
    );
  } catch {
    return false;
  }
};

export const onRequest = async ({ request, env }) => {
  if (request.method !== "POST") return reply(405, "method", { Allow: "POST" });
  if (!isSameSite(request)) return reply(403, "origin");

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return reply(400, "json");

  // Hidden field that people never see: only robots fill it in
  if (body.website) return reply(200);

  const form = Object.hasOwn(FORMS, body.form) ? FORMS[body.form] : null;
  const values = form && readFields(form.fields, body);
  if (!values) return reply(400, "fields");
  if (tooMany(request.headers.get("CF-Connecting-IP"))) {
    return reply(429, "limit");
  }

  // Google shows app passwords with spaces, which are not part of them
  const user = env.SMTP_USER?.trim();
  const pass = env.SMTP_PASS?.replace(/\s/g, "");
  if (!user || !pass) {
    console.error("SMTP_USER or SMTP_PASS is missing");
    return reply(503, "config");
  }

  const answerTo = values[form.replyTo];
  try {
    await sendMail({
      host: env.SMTP_HOST || "smtp.gmail.com",
      port: Number(env.SMTP_PORT) || 465,
      user,
      pass,
      mail: {
        from: user,
        to: env.CONTACT_TO?.trim() || user,
        replyTo: EMAIL.test(answerTo) ? answerTo : undefined,
        subject: form.subject(values),
        text: Object.entries(form.fields)
          .filter(([key]) => values[key])
          .map(([key, { label }]) =>
            key === "message"
              ? `\n${label}:\n${values[key]}`
              : `${label}: ${values[key]}`,
          )
          .join("\n"),
      },
    });
  } catch (error) {
    console.error("Email not sent:", error.message);
    return reply(502, "send");
  }
  return reply(200);
};
