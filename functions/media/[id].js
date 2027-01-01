import { database } from "../../server/db.js";

/** An image uploaded from the dashboard. Its address never changes content. */
export const onRequestGet = async ({ request, env, params, waitUntil }) => {
  const cached = await caches.default.match(request);
  if (cached) return cached;

  const db = await database(env).catch(() => null);
  const image = await db
    ?.prepare("SELECT type, data FROM media WHERE id = ?")
    .bind(params.id)
    .first();
  if (!image) return new Response("Not found", { status: 404 });

  const bytes = Uint8Array.from(atob(image.data), (c) => c.charCodeAt(0));
  const response = new Response(bytes, {
    headers: {
      "Content-Type": image.type,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'",
    },
  });
  waitUntil(caches.default.put(request, response.clone()));
  return response;
};
