/* global process */
import nodemailer from "nodemailer";

/**
 * Sends the Contact and Training forms to my inbox.
 * Settings (Vercel > Project > Settings > Environment Variables):
 *   SMTP_USER  the Gmail address that sends
 *   SMTP_PASS  its Google "app password", never the normal password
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
};

const EMAIL = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]+$/;
const oneLine = (text) => text.replace(/\s+/g, " ").trim();

// Slows down repeated sending from one address. Memory only, so best effort.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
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

const isSameSite = ({ origin, host }) => {
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
};

export default async function handler(req, res) {
  const reply = (status, error) =>
    res.status(status).json(error ? { ok: false, error } : { ok: true });

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return reply(405, "method");
  }
  if (!isSameSite(req.headers)) return reply(403, "origin");

  let body;
  try {
    body = req.body;
  } catch {
    return reply(400, "json");
  }
  if (!body || typeof body !== "object") return reply(400, "json");

  // Hidden field that people never see: only robots fill it in
  if (body.website) return reply(200);

  const form = Object.hasOwn(FORMS, body.form) ? FORMS[body.form] : null;
  const values = form && readFields(form.fields, body);
  if (!values) return reply(400, "fields");

  const ip = String(req.headers["x-forwarded-for"] ?? "").split(",")[0];
  if (tooMany(ip)) return reply(429, "limit");

  const { SMTP_USER, SMTP_PASS, CONTACT_TO, SMTP_HOST, SMTP_PORT } =
    process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    console.error("SMTP_USER or SMTP_PASS is missing");
    return reply(503, "config");
  }

  const port = Number(SMTP_PORT) || 465;
  const transport = nodemailer.createTransport({
    host: SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 8000,
  });

  const answerTo = values[form.replyTo];
  try {
    await transport.sendMail({
      from: { name: "Portfolio", address: SMTP_USER },
      to: CONTACT_TO || SMTP_USER,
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
    });
  } catch (error) {
    console.error("Email not sent:", error.code, error.responseCode);
    return reply(502, "send");
  }
  return reply(200);
}
