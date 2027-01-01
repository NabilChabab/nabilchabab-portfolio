import { PEOPLE, contactKey } from "../src/config/people.js";

const TABLES = [
  `CREATE TABLE IF NOT EXISTS people (
    id TEXT PRIMARY KEY, type TEXT NOT NULL, status TEXT NOT NULL,
    name TEXT NOT NULL, contact TEXT NOT NULL, contact_key TEXT NOT NULL,
    notes TEXT NOT NULL DEFAULT '', paid TEXT NOT NULL DEFAULT '[]',
    source TEXT NOT NULL DEFAULT '', seen INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS people_contact ON people (contact_key)`,
  `CREATE TABLE IF NOT EXISTS answers (
    id TEXT PRIMARY KEY, person_id TEXT NOT NULL, form TEXT NOT NULL,
    answers TEXT NOT NULL, created_at INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS answers_person ON answers (person_id)`,
  `CREATE TABLE IF NOT EXISTS items (
    id TEXT PRIMARY KEY, kind TEXT NOT NULL, data TEXT NOT NULL,
    published INTEGER NOT NULL DEFAULT 0, position INTEGER NOT NULL DEFAULT 0,
    updated_at INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS media (
    id TEXT PRIMARY KEY, type TEXT NOT NULL, data TEXT NOT NULL,
    alt TEXT NOT NULL DEFAULT '', size INTEGER NOT NULL,
    width INTEGER NOT NULL, height INTEGER NOT NULL,
    created_at INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS logins (
    id TEXT PRIMARY KEY, code_hash TEXT NOT NULL, ip TEXT NOT NULL,
    tries INTEGER NOT NULL DEFAULT 0, created_at INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS sessions (
    hash TEXT PRIMARY KEY, expires_at INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT)`,
  // Once only: the place where published testimonials appear
  `INSERT INTO items (id, kind, data, published, position, updated_at)
   SELECT 'testimonials', 'section',
     '{"type":"testimonials","place":"home-contact","title":"They tasted it","text":"","images":[],"formId":"","buttonLabel":"","buttonLink":""}',
     1, 0, 0
   WHERE NOT EXISTS (SELECT 1 FROM settings WHERE key = 'seeded')`,
  `INSERT OR IGNORE INTO settings (key, value) VALUES ('seeded', '1')`,
];

let ready = false;

/** The D1 database with its tables, or null when the site has none. */
export const database = async (env) => {
  if (!env.DB) return null;
  if (!ready) {
    await env.DB.batch(TABLES.map((sql) => env.DB.prepare(sql)));
    ready = true;
  }
  return env.DB;
};

export const newId = () => crypto.randomUUID().replaceAll("-", "").slice(0, 20);

const MAX_WAITING = 200;

/**
 * Saves a review from /review as a hidden testimonial. isNew goes away when I
 * save it in the dashboard, where I decide if it appears on the site.
 */
export const saveReview = async (db, { name, role, text }) => {
  const { waiting } = await db
    .prepare(
      `SELECT COUNT(*) AS waiting FROM items
       WHERE kind = 'testimonial' AND json_extract(data, '$.isNew') = 1`,
    )
    .first();
  if (waiting >= MAX_WAITING) throw new Error("too many reviews are waiting");
  const data = { name, role, text, photo: "", consent: true, isNew: true };
  await db
    .prepare(
      `INSERT INTO items (id, kind, data, published, position, updated_at)
       VALUES (?, 'testimonial', ?, 0, (SELECT COALESCE(MAX(position), 0) + 1 FROM items), ?)`,
    )
    .bind(newId(), JSON.stringify(data), Date.now())
    .run();
};

/**
 * Saves what someone sent with a form. One person per contact: a second form
 * is added to the same person, who becomes unread again.
 */
export const saveAnswers = async (
  db,
  { type, name, contact, form, answers },
) => {
  const now = Date.now();
  const key = contactKey(contact);
  const known = await db
    .prepare("SELECT id, type FROM people WHERE contact_key = ? LIMIT 1")
    .bind(key)
    .first();
  const id = known?.id ?? newId();
  const status = PEOPLE[type].statuses[0];

  let person;
  if (!known) {
    person = db
      .prepare(
        `INSERT INTO people (id, type, status, name, contact, contact_key, source, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .bind(id, type, status, name, contact, key, form, now, now);
  } else if (known.type === "workshop" && type !== "workshop") {
    // Someone from the workshop now wants classes or a project
    person = db
      .prepare(
        "UPDATE people SET type = ?, status = ?, seen = 0, updated_at = ? WHERE id = ?",
      )
      .bind(type, status, now, id);
  } else {
    person = db
      .prepare("UPDATE people SET seen = 0, updated_at = ? WHERE id = ?")
      .bind(now, id);
  }
  await db.batch([
    person,
    db
      .prepare(
        "INSERT INTO answers (id, person_id, form, answers, created_at) VALUES (?, ?, ?, ?, ?)",
      )
      .bind(newId(), id, form, JSON.stringify(answers), now),
  ]);
};
