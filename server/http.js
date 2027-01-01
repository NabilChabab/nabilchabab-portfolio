export const reply = (status, error, headers) =>
  Response.json(error ? { ok: false, error } : { ok: true }, {
    status,
    headers,
  });

/** Stops other websites from using the forms or the dashboard. */
export const isSameSite = (request) => {
  try {
    return (
      new URL(request.headers.get("Origin")).host === new URL(request.url).host
    );
  } catch {
    return false;
  }
};

/** The JSON object of a request, or null. */
export const readJson = async (request) => {
  const body = await request.json().catch(() => null);
  return body && typeof body === "object" && !Array.isArray(body) ? body : null;
};

// Plain characters only, so an address is always safe in a mail header
export const EMAIL =
  /^[\w.!#$%&'*+/=?^`{|}~-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/;
export const oneLine = (text) => text.replace(/\s+/g, " ").trim();
