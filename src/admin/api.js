/** Calls the dashboard API. Always resolves, with ok: false when it fails. */
export const api = async (method, path, body) => {
  try {
    const response = await fetch(`/api/admin/${path}`, {
      method,
      ...(method !== "GET" && {
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body ?? {}),
      }),
      signal: AbortSignal.timeout(30000),
    });
    const data = await response.json();
    return { ...data, status: response.status };
  } catch {
    return { ok: false, status: 0, error: "connection" };
  }
};

const ERRORS = {
  connection: "No connection to the server. Try again.",
  server: "The server had a problem. Try again.",
  login: "You are logged out. Log in again.",
};
export const errorText = (error) => ERRORS[error] ?? error;
