import {
  finishLogin,
  isLoggedIn,
  logout,
  startLogin,
} from "../../../server/auth.js";
import { database, newId } from "../../../server/db.js";
import { isSameSite, oneLine, readJson, reply } from "../../../server/http.js";
import { ITEMS } from "../../../server/items.js";
import { PEOPLE, contactKey } from "../../../src/config/people.js";

const MAX_IMPORT = 300;
const MAX_IMAGE = 900_000;
const IMAGE_TYPES = {
  "image/webp": /^RIFF[^]{4}WEBP/,
  "image/jpeg": /^\xff\xd8\xff/,
  "image/png": /^\x89PNG\r\n/,
};

const fail = (error, status = 400) => reply(status, error);
const done = (data) => Response.json({ ok: true, ...data });
const words = (value, max) =>
  typeof value === "string" ? oneLine(value).slice(0, max) : "";

/* People */

const readPerson = (body) => {
  const type = Object.hasOwn(PEOPLE, body.type) ? body.type : null;
  const name = words(body.name, 80);
  const contact = words(body.contact, 120);
  if (!type || !name || !contact) return null;
  const { statuses } = PEOPLE[type];
  const paid = Array.isArray(body.paid) ? body.paid : [];
  return {
    type,
    name,
    contact,
    status: statuses.includes(body.status) ? body.status : statuses[0],
    notes: typeof body.notes === "string" ? body.notes.slice(0, 5000) : "",
    paid: [...new Set(paid)].filter((m) => /^\d{4}-\d{2}$/.test(m)).sort(),
  };
};

const insertPerson = (db, person, source) => {
  const now = Date.now();
  return db
    .prepare(
      `INSERT INTO people (id, type, status, name, contact, contact_key, notes, paid, source, seen, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)`,
    )
    .bind(
      newId(),
      person.type,
      person.status,
      person.name,
      person.contact,
      contactKey(person.contact),
      person.notes,
      JSON.stringify(person.paid),
      source,
      now,
      now,
    );
};

const knownContacts = async (db) => {
  const { results } = await db.prepare("SELECT contact_key FROM people").all();
  return new Set(results.map((row) => row.contact_key));
};

const addPerson = async ({ db, body }) => {
  const person = readPerson(body);
  if (!person) return fail("Add a name and a contact.");
  if ((await knownContacts(db)).has(contactKey(person.contact))) {
    return fail("This contact is already in your list.", 409);
  }
  await insertPerson(db, person, "Added by me").run();
  return done();
};

const importPeople = async ({ db, body }) => {
  const rows = Array.isArray(body.people) ? body.people : [];
  if (rows.length > MAX_IMPORT) return fail(`${MAX_IMPORT} people at most.`);
  const known = await knownContacts(db);
  const inserts = [];
  for (const row of rows) {
    const person = readPerson({ ...row, type: body.type });
    if (!person || known.has(contactKey(person.contact))) continue;
    known.add(contactKey(person.contact));
    inserts.push(insertPerson(db, person, "Imported"));
  }
  if (inserts.length) await db.batch(inserts);
  return done({ added: inserts.length, skipped: rows.length - inserts.length });
};

const editPerson = async ({ db, body, id }) => {
  const person = readPerson(body);
  if (!person) return fail("Add a name and a contact.");
  const key = contactKey(person.contact);
  const other = await db
    .prepare("SELECT 1 FROM people WHERE contact_key = ? AND id != ?")
    .bind(key, id)
    .first();
  if (other) return fail("Another person has this contact.", 409);
  const { meta } = await db
    .prepare(
      `UPDATE people SET type = ?, status = ?, name = ?, contact = ?, contact_key = ?,
       notes = ?, paid = ?, seen = 1, updated_at = ? WHERE id = ?`,
    )
    .bind(
      person.type,
      person.status,
      person.name,
      person.contact,
      key,
      person.notes,
      JSON.stringify(person.paid),
      Date.now(),
      id,
    )
    .run();
  return meta.changes ? done() : fail("This person was deleted.", 404);
};

/** What the person sent. Opening it marks the person as read. */
const openPerson = async ({ db, id }) => {
  const [answers] = await db.batch([
    db
      .prepare(
        "SELECT form, answers, created_at FROM answers WHERE person_id = ? ORDER BY created_at DESC",
      )
      .bind(id),
    db.prepare("UPDATE people SET seen = 1 WHERE id = ?").bind(id),
  ]);
  return done({
    answers: answers.results.map((row) => ({
      ...row,
      answers: JSON.parse(row.answers),
    })),
  });
};

const deletePerson = async ({ db, id }) => {
  await db.batch([
    db.prepare("DELETE FROM answers WHERE person_id = ?").bind(id),
    db.prepare("DELETE FROM people WHERE id = ?").bind(id),
  ]);
  return done();
};

/* Testimonials, sections and forms */

const saveItem = async ({ db, body, id }) => {
  const kind = Object.hasOwn(ITEMS, body.kind) ? body.kind : null;
  if (!kind || !body.data || typeof body.data !== "object") {
    return fail("Nothing to save.");
  }
  const published = body.published === true;
  const { data, error } = ITEMS[kind](body.data, published);
  if (error) return fail(error);
  if (kind === "form") {
    const taken = await db
      .prepare(
        "SELECT 1 FROM items WHERE kind = 'form' AND json_extract(data, '$.slug') = ? AND id != ?",
      )
      .bind(data.slug, id ?? "")
      .first();
    if (taken) return fail("Another form has this address.", 409);
  }

  const now = Date.now();
  if (!id) {
    const item = newId();
    await db
      .prepare(
        `INSERT INTO items (id, kind, data, published, position, updated_at)
         VALUES (?, ?, ?, ?, (SELECT COALESCE(MAX(position), 0) + 1 FROM items), ?)`,
      )
      .bind(item, kind, JSON.stringify(data), Number(published), now)
      .run();
    return done({ id: item });
  }
  const { meta } = await db
    .prepare(
      "UPDATE items SET data = ?, published = ?, updated_at = ? WHERE id = ? AND kind = ?",
    )
    .bind(JSON.stringify(data), Number(published), now, id, kind)
    .run();
  return meta.changes ? done({ id }) : fail("It was deleted.", 404);
};

const orderItems = async ({ db, body }) => {
  const ids = Array.isArray(body.ids) ? body.ids.slice(0, 200) : [];
  if (!ids.every((id) => typeof id === "string")) return fail("Wrong order.");
  if (ids.length) {
    await db.batch(
      ids.map((id, index) =>
        db
          .prepare("UPDATE items SET position = ? WHERE id = ?")
          .bind(index + 1, id),
      ),
    );
  }
  return done();
};

const deleteItem = async ({ db, id }) => {
  const used = await db
    .prepare(
      "SELECT 1 FROM items WHERE kind = 'section' AND json_extract(data, '$.formId') = ?",
    )
    .bind(id)
    .first();
  if (used) return fail("A section shows this form. Change it first.", 409);
  await db.prepare("DELETE FROM items WHERE id = ?").bind(id).run();
  return done();
};

/* Images */

const addImage = async ({ db, body }) => {
  const { type, data, width, height } = body;
  const sizes = [width, height].every((n) => Number.isInteger(n) && n > 0);
  if (!Object.hasOwn(IMAGE_TYPES, type) || typeof data !== "string" || !sizes) {
    return fail("This file is not an image.");
  }
  if (data.length > MAX_IMAGE) return fail("This image is too heavy.", 413);
  if (
    !/^[A-Za-z0-9+/]+={0,2}$/.test(data) ||
    data.length % 4 ||
    !IMAGE_TYPES[type].test(atob(data.slice(0, 24)))
  ) {
    return fail("This file is not an image.");
  }
  const id = newId();
  await db
    .prepare(
      "INSERT INTO media (id, type, data, alt, size, width, height, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    )
    .bind(
      id,
      type,
      data,
      words(body.alt, 200),
      Math.floor((data.length * 3) / 4),
      width,
      height,
      Date.now(),
    )
    .run();
  return done({ id });
};

const editImage = async ({ db, body, id }) => {
  await db
    .prepare("UPDATE media SET alt = ? WHERE id = ?")
    .bind(words(body.alt, 200), id)
    .run();
  return done();
};

const deleteImage = async ({ db, id }) => {
  const used = await db
    .prepare("SELECT 1 FROM items WHERE instr(data, ?) > 0")
    .bind(`"${id}"`)
    .first();
  if (used) return fail("This image is used. Remove it there first.", 409);
  await db.prepare("DELETE FROM media WHERE id = ?").bind(id).run();
  return done();
};

/** Everything except the images themselves and the answers. */
const readAll = async ({ db }) => {
  const [people, items, media] = await db.batch([
    db.prepare(
      `SELECT id, type, status, name, contact, notes, paid, source, seen, created_at
       FROM people ORDER BY created_at DESC`,
    ),
    db.prepare(
      "SELECT id, kind, data, published FROM items ORDER BY position, updated_at",
    ),
    db.prepare(
      "SELECT id, alt, size, width, height FROM media ORDER BY created_at DESC",
    ),
  ]);
  return done({
    people: people.results.map((row) => ({
      ...row,
      seen: Boolean(row.seen),
      paid: JSON.parse(row.paid),
    })),
    items: items.results.map((row) => ({
      ...row,
      published: Boolean(row.published),
      data: JSON.parse(row.data),
    })),
    images: media.results,
  });
};

const ROUTES = {
  "GET all": readAll,
  "POST people": addPerson,
  "POST people/import": importPeople,
  "GET people/:id": openPerson,
  "PUT people/:id": editPerson,
  "DELETE people/:id": deletePerson,
  "POST items": saveItem,
  "POST items/order": orderItems,
  "PUT items/:id": saveItem,
  "DELETE items/:id": deleteItem,
  "POST images": addImage,
  "PUT images/:id": editImage,
  "DELETE images/:id": deleteImage,
  "POST logout": ({ db, request, body }) => logout(db, request, body),
};

const handle = async ({ request, env, params }) => {
  const [section = "", id] = params.path ?? [];
  const { method } = request;
  if (method !== "GET" && !isSameSite(request)) return fail("origin", 403);

  const db = await database(env);
  if (!db) return fail("database", 503);
  const body = method === "GET" ? {} : ((await readJson(request)) ?? {});

  if (method === "POST" && section === "login") {
    return id === "check"
      ? finishLogin(db, body)
      : startLogin(db, env, request);
  }
  // Everything below is only for me
  if (!(await isLoggedIn(db, request))) return fail("login", 401);

  const route =
    ROUTES[`${method} ${[section, id].filter(Boolean).join("/")}`] ??
    (id && ROUTES[`${method} ${section}/:id`]);
  return route ? route({ db, body, id, request }) : fail("unknown", 404);
};

/** The API of the dashboard (src/admin). */
export const onRequest = async (context) => {
  let response;
  try {
    response = await handle(context);
  } catch (error) {
    console.error("Dashboard:", error.message);
    response = fail("server", 500);
  }
  response.headers.set("Cache-Control", "no-store");
  return response;
};
