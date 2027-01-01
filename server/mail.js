import { sendMail } from "./smtp.js";

/** Sends an email to my own inbox, with the SMTP settings of the site. */
export const sendToMe = async (env, { subject, text, replyTo }) => {
  // Google shows app passwords with spaces, which are not part of them
  const user = env.SMTP_USER?.trim();
  const pass = env.SMTP_PASS?.replace(/\s/g, "");
  if (!user || !pass) throw new Error("SMTP_USER or SMTP_PASS is missing");
  await sendMail({
    host: env.SMTP_HOST || "smtp.gmail.com",
    port: Number(env.SMTP_PORT) || 465,
    user,
    pass,
    mail: {
      from: user,
      to: env.CONTACT_TO?.trim() || user,
      replyTo,
      subject,
      text,
    },
  });
};
