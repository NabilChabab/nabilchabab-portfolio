import recapImage from "@/assets/training/workshop-2027-01.webp";

/**
 * The free online workshop, shown on /training until `end`.
 * For a new one: change `end`, `when` and the topics.
 * Leave a margin in `end`: Morocco is at GMT or GMT+1 depending on the period.
 */
export const workshop = {
  end: "2027-01-01T22:00:00Z",
  badge: "Free workshop",
  when: "Friday, January 1, 2027 at 8 pm",
  whenShort: "Friday, January 1, 8 pm",
  zone: "Online, Morocco time",
  title: "Your future in IT in 2027",
  lead: "A free session for students. I answer all your questions about the job, from my experience as a developer.",
  menu: "ON THE MENU",
  topics: [
    "1x the future of AI",
    "1x the future of IT jobs",
    "1x the skills you need",
    "1x getting better in 2027",
  ],
  note: "Unlimited questions",
  name: "Full name",
  contact: "WhatsApp or email",
  question: "Your question (optional)",
  questionHint: "What you want to ask during the session...",
  submit: "Sign me up",
  sending: "Sending...",
  whatsapp: "WhatsApp",
  whatsappHint: "Or send me “WORKSHOP” on WhatsApp and I will sign you up.",
  sent: "Done, your place is booked! I will send you the link before the session.",
  failed:
    "Your registration was not sent. Try again, or send me “WORKSHOP” on WhatsApp.",
};

export const isWorkshopOpen = () => Date.now() < Date.parse(workshop.end);

/** The last workshop, shown when no workshop is open. */
export const lastWorkshop = {
  image: recapImage,
  width: 1552,
  height: 904,
  alt: "My Google Meet screen during the workshop, with the students' names and photos blurred",
  badge: "Last workshop",
  title: "Your future in IT in 2027",
  when: "January 1, 2027, online",
  text: "About 18 students joined me to talk about AI, IT jobs and the skills to build, and to ask their questions.",
  caption: "The real session. Names and photos are blurred.",
  next: "Join the next one",
  nextText: "Hi Nabil, I want to join the next workshop.",
};
