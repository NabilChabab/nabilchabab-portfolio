/** Kinds of people in the dashboard and their steps. Also used by the server. */
export const PEOPLE = {
  workshop: {
    label: "Workshop",
    statuses: ["Registered", "Came", "Did not come"],
  },
  student: {
    label: "Students",
    statuses: ["New", "Waiting list", "Active", "Finished", "Stopped"],
  },
  client: {
    label: "Clients",
    statuses: ["New", "Call booked", "Quote sent", "Won", "Lost"],
  },
};

/** The color of each status in the dashboard. */
export const TONES = {
  Registered: "blue",
  Came: "green",
  "Did not come": "red",
  New: "blue",
  "Waiting list": "amber",
  Active: "green",
  Finished: "violet",
  Stopped: "gray",
  "Call booked": "amber",
  "Quote sent": "violet",
  Won: "green",
  Lost: "gray",
};

/** The same person, however the number or the address is written. */
export const contactKey = (contact) => {
  const text = contact.trim().toLowerCase();
  const digits = text.replace(/\D/g, "");
  return !text.includes("@") && digits.length >= 9 ? digits.slice(-9) : text;
};
