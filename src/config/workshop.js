/**
 * The free online workshop, shown on /training until `end`.
 * For a new one: change `end`, `when` and the topics.
 * Leave a margin in `end`: Morocco is at GMT or GMT+1 depending on the period.
 */
export const workshop = {
  end: "2027-01-01T22:00:00Z",
  fr: {
    badge: "Workshop gratuit",
    when: "Vendredi 1er janvier 2027 à 20h",
    whenShort: "vendredi 1er janvier, 20h",
    zone: "En ligne, heure du Maroc",
    title: "Ton avenir dans l'IT en 2027",
    lead: "Une session gratuite pour les étudiants. Je réponds à toutes tes questions sur le métier, à partir de mon expérience de développeur.",
    menu: "AU MENU",
    topics: [
      "1x l'avenir de l'IA",
      "1x l'avenir des métiers IT",
      "1x les compétences à avoir",
      "1x progresser en 2027",
    ],
    note: "Tes questions à volonté",
    name: "Nom complet",
    contact: "WhatsApp ou e-mail",
    question: "Ta question (facultatif)",
    questionHint: "Ce que tu veux demander pendant la session...",
    submit: "Je m'inscris",
    sending: "Envoi...",
    whatsapp: "WhatsApp",
    whatsappHint: "Ou envoie-moi « WORKSHOP » sur WhatsApp et je t'inscris.",
    sent: "C'est noté, ta place est réservée ! Je t'envoie le lien avant la session.",
    failed:
      "L'inscription n'est pas partie. Réessaie, ou envoie-moi « WORKSHOP » sur WhatsApp.",
  },
  en: {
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
  },
};

export const isWorkshopOpen = () => Date.now() < Date.parse(workshop.end);
