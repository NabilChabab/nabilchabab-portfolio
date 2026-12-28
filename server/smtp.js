import { connect } from "cloudflare:sockets";

const TIMEOUT_MS = 15000;
const encoder = new TextEncoder();

const base64 = (text) => {
  let binary = "";
  for (const byte of encoder.encode(text)) binary += String.fromCharCode(byte);
  return btoa(binary);
};

/** Text for a mail header, in short encoded pieces so accents are safe. */
const headerText = (text) => {
  const pieces = [];
  let piece = "";
  for (const char of text) {
    if (encoder.encode(piece + char).length > 42) {
      pieces.push(piece);
      piece = "";
    }
    piece += char;
  }
  return [...pieces, piece]
    .map((part) => `=?UTF-8?B?${base64(part)}?=`)
    .join("\r\n ");
};

const buildMessage = ({ from, to, replyTo, subject, text }) =>
  [
    `From: Portfolio <${from}>`,
    `To: <${to}>`,
    ...(replyTo ? [`Reply-To: <${replyTo}>`] : []),
    `Subject: ${headerText(subject)}`,
    `Date: ${new Date().toUTCString().replace("GMT", "+0000")}`,
    `Message-ID: <${crypto.randomUUID()}@${from.split("@")[1]}>`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: base64",
    "",
    base64(text)
      .match(/.{1,76}/g)
      .join("\r\n"),
  ].join("\r\n");

const talk = async (socket, { host, user, pass, mail }) => {
  const reader = socket.readable.getReader();
  const writer = socket.writable.getWriter();
  const decoder = new TextDecoder();
  let buffer = "";

  // An answer can have several lines; the last one has a space after the code
  const expect = async (step, code) => {
    for (;;) {
      const answer = buffer.match(/^(?:\d{3}-.*\r\n)*(\d{3})(?: .*)?\r\n/);
      if (answer) {
        buffer = buffer.slice(answer[0].length);
        if (answer[1] !== code) throw new Error(`${step}: ${answer[1]}`);
        return;
      }
      const { value, done } = await reader.read();
      if (done) throw new Error(`${step}: connection closed`);
      buffer += decoder.decode(value, { stream: true });
    }
  };
  const send = (line) => writer.write(encoder.encode(`${line}\r\n`));

  await expect("connect", "220");
  await send(`EHLO ${mail.from.split("@")[1]}`);
  await expect("hello", "250");
  await send(`AUTH PLAIN ${base64(`\0${user}\0${pass}`)}`);
  await expect(`login to ${host}`, "235");
  await send(`MAIL FROM:<${mail.from}>`);
  await expect("sender", "250");
  await send(`RCPT TO:<${mail.to}>`);
  await expect("recipient", "250");
  await send("DATA");
  await expect("data", "354");
  await send(`${buildMessage(mail)}\r\n.`);
  await expect("message", "250");
  await send("QUIT").catch(() => {});
};

/**
 * Sends one plain text email over SMTP, always encrypted.
 * Only a server on this computer (tests) may be used without encryption.
 */
export const sendMail = async ({ host, port, user, pass, mail }) => {
  const socket = connect(
    { hostname: host, port },
    { secureTransport: host === "127.0.0.1" ? "off" : "on" },
  );
  socket.closed.catch(() => {});
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error("timeout")), TIMEOUT_MS);
  });
  try {
    await Promise.race([talk(socket, { host, user, pass, mail }), timeout]);
  } finally {
    clearTimeout(timer);
    socket.close().catch(() => {});
  }
};
