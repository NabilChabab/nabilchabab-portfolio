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

/** The same person, however the number or the address is written. */
export const contactKey = (contact) => {
  const text = contact.trim().toLowerCase();
  const digits = text.replace(/\D/g, "");
  return !text.includes("@") && digits.length >= 9 ? digits.slice(-9) : text;
};
