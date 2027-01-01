import { database } from "../../server/db.js";

/** What the dashboard has published, for the pages of the site. */
export const onRequestGet = async ({ env }) => {
  const content = { sections: [], testimonials: [], forms: [], images: {} };
  const db = await database(env).catch(() => null);
  if (!db) {
    return Response.json(content, { headers: { "Cache-Control": "no-store" } });
  }

  const { results } = await db
    .prepare(
      "SELECT id, kind, data FROM items WHERE published = 1 ORDER BY position, updated_at",
    )
    .all();
  const used = new Set();
  for (const { id, kind, data } of results) {
    const item = { id, ...JSON.parse(data) };
    delete item.consent;
    content[`${kind}s`].push(item);
    [item.photo, ...(item.images ?? [])].forEach((image) => used.add(image));
  }
  const images = await db
    .prepare("SELECT id, alt, width, height FROM media")
    .all();
  for (const { id, ...image } of images.results) {
    if (used.has(id)) content.images[id] = image;
  }
  return Response.json(content, {
    headers: { "Cache-Control": "public, max-age=60" },
  });
};
