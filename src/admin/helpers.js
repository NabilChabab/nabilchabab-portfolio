/** A wa.me or mailto: link for a contact, or null. */
export const contactLink = (contact) => {
  if (contact.includes("@")) return `mailto:${contact.trim()}`;
  let digits = contact.replace(/\D/g, "").replace(/^00/, "");
  if (digits.length < 9) return null;
  // Moroccan numbers are often written 06 12 34 56 78
  if (/^0[5-7]\d{8}$/.test(digits)) digits = `212${digits.slice(1)}`;
  if (/^[67]\d{8}$/.test(digits)) digits = `212${digits}`;
  return `https://wa.me/${digits}`;
};

/** 0612345678 -> 06 12 34 56 78. Everything else stays as it is. */
export const formatContact = (contact) =>
  /^0\d{9}$/.test(contact) ? contact.match(/\d\d/g).join(" ") : contact;

/** "today", "yesterday", "5 days ago", then the date. */
export const formatAgo = (time) => {
  const day = (date) => new Date(date).setHours(0, 0, 0, 0);
  const days = Math.round((day(Date.now()) - day(time)) / 86400000);
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  return days < 30 ? `${days} days ago` : formatDate(time);
};

export const formatDate = (time) =>
  new Date(time).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

/** "2027-01", offset in months from now. */
export const monthKey = (offset = 0) => {
  const now = new Date();
  const month = new Date(now.getFullYear(), now.getMonth() + offset, 1);
  return `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, "0")}`;
};

export const monthName = (key) => {
  const [year, month] = key.split("-").map(Number);
  return new Date(year, month - 1, 1).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
  });
};

/** One person per line: the name, then a number or an email at the end. */
export const parsePeople = (text) => {
  const people = [];
  const wrong = [];
  for (const line of text.split("\n")) {
    if (!line.trim()) continue;
    const match = line
      .trim()
      .match(/^(.+?)[\s,;|:-]+(\+?\d[\d\s().-]{7,}\d|[^\s@]+@[^\s@]+\.\w+)$/);
    if (match) people.push({ name: match[1].trim(), contact: match[2].trim() });
    else wrong.push(line.trim());
  }
  return { people, wrong };
};

// A cell that starts like a formula would run in Excel
const cell = (value) => {
  const text = String(value);
  const safe = /^([=@\t\r]|[+-](?!\d[\d\s().-]*$))/.test(text)
    ? `'${text}`
    : text;
  return `"${safe.replaceAll('"', '""')}"`;
};

export const downloadCsv = (people, name) => {
  const rows = [
    ["Name", "Contact", "Type", "Status", "Paid", "Notes", "From", "Date"],
    ...people.map((p) => [
      p.name,
      p.contact,
      p.type,
      p.status,
      p.paid.join(" "),
      p.notes,
      p.source,
      new Date(p.created_at).toISOString().slice(0, 10),
    ]),
  ];
  const csv = rows.map((row) => row.map(cell).join(",")).join("\r\n");
  // The mark at the start makes Excel read the accents correctly
  const url = URL.createObjectURL(
    new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }),
  );
  const link = Object.assign(document.createElement("a"), {
    href: url,
    download: name,
  });
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

const MAX_SIDE = 1600;
const MAX_BYTES = 600_000;

const toBlob = (canvas, type, quality) =>
  new Promise((resolve) => canvas.toBlob(resolve, type, quality));

/** Makes an image file light enough for the site: { type, data, width, height }. */
export const prepareImage = async (file) => {
  const source = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  let scale = Math.min(1, MAX_SIDE / Math.max(source.width, source.height));
  let blob;
  for (const quality of [0.85, 0.75, 0.65, 0.55]) {
    canvas.width = Math.max(1, Math.round(source.width * scale));
    canvas.height = Math.max(1, Math.round(source.height * scale));
    const pen = canvas.getContext("2d");
    pen.drawImage(source, 0, 0, canvas.width, canvas.height);
    blob = await toBlob(canvas, "image/webp", quality);
    // Safari cannot write WebP and gives a PNG back
    if (blob?.type !== "image/webp") {
      pen.globalCompositeOperation = "destination-over";
      pen.fillStyle = "#fff";
      pen.fillRect(0, 0, canvas.width, canvas.height);
      blob = await toBlob(canvas, "image/jpeg", quality);
    }
    if (blob.size <= MAX_BYTES) break;
    scale *= 0.85;
  }
  const data = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
  return { type: blob.type, data, width: canvas.width, height: canvas.height };
};
