/**
 * Runs the whole site on this computer with its API, a local database and a
 * pretend mailbox: emails are printed here and never leave the computer.
 * Usage: npm run dashboard, then open http://localhost:8788/admin
 */
import { spawn } from "node:child_process";
import net from "node:net";

const PORT = process.env.PORT ?? "8788";
const MAIL_PORT = Number(PORT) + 1000;
const WRANGLER = process.env.WRANGLER ?? "npx --yes wrangler@4.177.0";

const showMail = (raw) => {
  const [head, body] = raw.split("\r\n\r\n");
  const decode = (text) => Buffer.from(text, "base64").toString();
  const subject = [...head.matchAll(/=\?UTF-8\?B\?(.*?)\?=/g)]
    .map(([, part]) => decode(part))
    .join("");
  console.log(`\n--- Email: ${subject} ---\n${decode(body)}\n---\n`);
};

net
  .createServer((socket) => {
    const say = (line) => socket.write(`${line}\r\n`);
    let buffer = "";
    let inMail = false;
    say("220 local");
    socket.on("error", () => {});
    socket.on("data", (chunk) => {
      buffer += chunk;
      for (;;) {
        const end = buffer.indexOf(inMail ? "\r\n.\r\n" : "\r\n");
        if (end < 0) return;
        const text = buffer.slice(0, end);
        buffer = buffer.slice(end + (inMail ? 5 : 2));
        if (inMail) {
          inMail = false;
          showMail(text);
          say("250 ok");
        } else if (text === "DATA") {
          inMail = true;
          say("354 go");
        } else if (text.startsWith("AUTH")) say("235 ok");
        else if (text === "QUIT") socket.end("221 bye\r\n");
        else say("250 ok");
      }
    });
  })
  .listen(MAIL_PORT, "127.0.0.1");

const settings = {
  SMTP_HOST: "127.0.0.1",
  SMTP_PORT: MAIL_PORT,
  SMTP_USER: "me@example.test",
  SMTP_PASS: "local",
  CONTACT_TO: "me@example.test",
};
const site = spawn(
  [
    WRANGLER,
    "pages dev dist --ip 127.0.0.1 --d1 DB=portfolio",
    `--port ${PORT} --compatibility-date 2026-10-01`,
    ...Object.entries(settings).map(([key, value]) => `-b ${key}=${value}`),
  ].join(" "),
  {
    shell: true,
    stdio: "inherit",
    env: { ...process.env, WRANGLER_SEND_METRICS: "false" },
  },
);
site.on("exit", (code) => process.exit(code ?? 0));
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => site.kill(signal));
}
