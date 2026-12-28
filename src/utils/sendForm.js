/** Sends a form to /api/contact (functions/api/contact.js). Resolves to true only if the email left. */
export const sendForm = async (form, data) => {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ form, ...data }),
      signal: AbortSignal.timeout(20000),
    });
    return response.ok && (await response.json()).ok === true;
  } catch {
    return false;
  }
};
