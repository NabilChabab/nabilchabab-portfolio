import { newId } from "./db.js";
import { reply } from "./http.js";
import { sendToMe } from "./mail.js";

/*
 * Login of the dashboard. There is no password: a code goes to my own inbox,
 * never to an address typed in the page. Only hashes are kept in the database.
 */
const COOKIE = "__Host-admin";
const SESSION_MS = 30 * 24 * 3600 * 1000;
const CODE_MS = 10 * 60 * 1000;
const MAX_TRIES = 5;
const HOUR_MS = 3600 * 1000;
const MAX_CODES_PER_IP = 5;
const MAX_CODES = 20;

const hash = async (text) => {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
};

const cookie = (value, maxAge) =>
  `${COOKIE}=${value}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Strict`;

const readToken = (request) =>
  request.headers
    .get("Cookie")
    ?.split(/;\s*/)
    .find((part) => part.startsWith(`${COOKIE}=`))
    ?.slice(COOKIE.length + 1);

/** Eight digits, every one as likely as the others. */
const newCode = () => {
  const limit = 4_200_000_000;
  let number;
  do [number] = crypto.getRandomValues(new Uint32Array(1));
  while (number >= limit);
  return String(number % 100_000_000).padStart(8, "0");
};

export const isLoggedIn = async (db, request) => {
  const token = readToken(request);
  if (!token) return false;
  const session = await db
    .prepare("SELECT 1 FROM sessions WHERE hash = ? AND expires_at > ?")
    .bind(await hash(token), Date.now())
    .first();
  return Boolean(session);
};

export const startLogin = async (db, env, request) => {
  const now = Date.now();
  const ip = await hash(request.headers.get("CF-Connecting-IP") ?? "");
  await db
    .prepare("DELETE FROM logins WHERE created_at < ?")
    .bind(now - HOUR_MS)
    .run();
  const sent = await db
    .prepare("SELECT COUNT(*) AS total, SUM(ip = ?) AS mine FROM logins")
    .bind(ip)
    .first();
  if (sent.total >= MAX_CODES || sent.mine >= MAX_CODES_PER_IP) {
    return reply(429, "limit");
  }

  const id = newId();
  const code = newCode();
  await db
    .prepare(
      "INSERT INTO logins (id, code_hash, ip, created_at) VALUES (?, ?, ?, ?)",
    )
    .bind(id, await hash(id + code), ip, now)
    .run();
  try {
    await sendToMe(env, {
      subject: "Your dashboard code",
      text: `${code.slice(0, 4)} ${code.slice(4)}\n\nIt works for 10 minutes, on the page where you asked for it.\nYou did not ask for it? Ignore this email and never share the code.`,
    });
  } catch (error) {
    console.error("Code not sent:", error.message);
    return reply(502, "send");
  }
  return Response.json({ ok: true, id });
};

export const finishLogin = async (db, { id, code }) => {
  if (typeof id !== "string" || typeof code !== "string") {
    return reply(400, "fields");
  }
  const now = Date.now();
  // The try is counted before the code is compared
  const login = await db
    .prepare(
      `UPDATE logins SET tries = tries + 1
       WHERE id = ? AND tries < ? AND created_at > ? RETURNING code_hash`,
    )
    .bind(id, MAX_TRIES, now - CODE_MS)
    .first();
  if (!login) return reply(401, "expired");
  if (login.code_hash !== (await hash(id + code.replace(/\D/g, "")))) {
    return reply(401, "code");
  }

  const token = newId() + newId();
  await db.batch([
    // A code works once
    db.prepare("UPDATE logins SET tries = ? WHERE id = ?").bind(MAX_TRIES, id),
    db.prepare("DELETE FROM sessions WHERE expires_at < ?").bind(now),
    db
      .prepare("INSERT INTO sessions (hash, expires_at) VALUES (?, ?)")
      .bind(await hash(token), now + SESSION_MS),
  ]);
  return reply(200, null, { "Set-Cookie": cookie(token, SESSION_MS / 1000) });
};

/** Ends this session, or every session with `everywhere`. */
export const logout = async (db, request, { everywhere }) => {
  if (everywhere) await db.prepare("DELETE FROM sessions").run();
  else {
    await db
      .prepare("DELETE FROM sessions WHERE hash = ?")
      .bind(await hash(readToken(request)))
      .run();
  }
  return reply(200, null, { "Set-Cookie": cookie("", 0) });
};
