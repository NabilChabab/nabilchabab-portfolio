import exam from "@/assets/training/exam.webp";
import intern from "@/assets/training/intern.webp";
import project from "@/assets/training/project.webp";
import zero from "@/assets/training/zero.webp";

export const schools = ["OFPPT / ISTA", "ENSA", "EMSI", "CMC", "EST"];

/** All the text of the Training page. French first: it is for students. */
export const training = {
  fr: {
    title: "Apprends à coder, en 1 à 1",
    lead: "Je suis Nabil, développeur web et mobile et formateur en ligne. Toi, moi, et ton projet : chaque séance est seulement pour toi.",
    facts: [
      "1 étudiant par séance",
      "2 séances par semaine",
      "En ligne, sur Google Meet",
    ],
    reserve: "Réserver ma place",
    whatsapp: "WhatsApp",
    whatsappText: "Salam Nabil, j'ai une question sur tes cours en ligne.",
    offersTitle: "Ce qu'on fait ensemble",
    offers: [
      {
        image: zero,
        alt: "Illustration d'un cours en ligne : une première page HTML et JavaScript",
        title: "On part de zéro",
        text: "Tu n'as jamais codé, ou tu te sens perdu en classe ? On reprend les bases, à ton rythme, jusqu'à ce que ce soit clair.",
      },
      {
        image: project,
        alt: "Illustration d'un cours en ligne : une application de bibliothèque",
        title: "Tu construis de vrais projets",
        text: "Pas seulement des exercices. Tu crées des applications que tu sais expliquer et que tu peux mettre sur ton CV.",
      },
      {
        image: exam,
        alt: "Illustration d'un cours en ligne : un diagramme pour le projet de fin d'études",
        title: "Tu prépares tes EFM et ton projet final",
        text: "On révise les modules avant les EFM. Pour le projet de fin d'études, je t'accompagne de l'idée jusqu'à la présentation.",
      },
      {
        image: intern,
        alt: "Illustration d'un cours en ligne : la préparation d'un CV",
        title: "Tu cherches ton premier stage",
        text: "Je t'aide à préparer ton CV et à trouver un stage, pour avoir ta première expérience.",
      },
    ],
    illustration: "Ces images sont des illustrations, pas de vrais étudiants.",
    whoTitle: "Pour qui ?",
    who: "Pour les étudiants en Développement Digital à l'OFPPT / ISTA, en 1ère et 2ème année, et pour ceux de l'ENSA, l'EMSI, la CMC et l'EST. Et pour tous les développeurs juniors.",
    formTitle: "Réserve ta place",
    formLead:
      "Remplis le formulaire et je te réponds pour fixer ta première séance.",
    name: "Nom complet",
    contact: "WhatsApp ou e-mail",
    school: "École",
    level: "Niveau",
    levels: [
      "1ère année",
      "2ème année",
      "3ème année ou plus",
      "Je ne suis pas étudiant",
    ],
    goal: "Ton objectif",
    goals: [
      "Commencer de zéro",
      "Construire un projet",
      "Préparer mes EFM",
      "Projet de fin d'études",
      "Trouver un stage",
    ],
    message: "Message (facultatif)",
    messageHint: "Tes disponibilités, ta question...",
    choose: "Choisir",
    other: "Autre",
    submit: "Envoyer ma demande",
    submitShort: "Envoyer",
    sending: "Envoi...",
    submitWhatsapp: "Envoyer sur WhatsApp",
    sent: "Merci ! Ta demande est bien envoyée. Je te réponds bientôt.",
    failed:
      "La demande n'est pas partie. Réessaie, utilise WhatsApp, ou écris-moi à",
    opened:
      "WhatsApp devrait s'ouvrir avec ton message. Rien ne s'ouvre ? Écris-moi à",
    intro: "Salam Nabil, je veux réserver une place pour tes cours en ligne.",
  },
  en: {
    title: "Learn to code, 1 to 1",
    lead: "I'm Nabil, a web and mobile developer and online trainer. You, me and your project: every session is only for you.",
    facts: [
      "1 student per session",
      "2 sessions per week",
      "Online, on Google Meet",
    ],
    reserve: "Reserve my place",
    whatsapp: "WhatsApp",
    whatsappText: "Hi Nabil, I have a question about your online classes.",
    offersTitle: "What we do together",
    offers: [
      {
        image: zero,
        alt: "Illustration of an online class: a first HTML and JavaScript page",
        title: "We start from zero",
        text: "Never coded before, or feeling lost in class? We go back to the basics, at your speed, until they are clear.",
      },
      {
        image: project,
        alt: "Illustration of an online class: a library app",
        title: "You build real projects",
        text: "Not only exercises. You create apps that you can explain and put on your CV.",
      },
      {
        image: exam,
        alt: "Illustration of an online class: a diagram for the final project",
        title: "You prepare your EFM and final project",
        text: "We review the modules before your EFM exams. For the final project, I guide you from the idea to the presentation.",
      },
      {
        image: intern,
        alt: "Illustration of an online class: preparing a CV",
        title: "You look for your first internship",
        text: "I help you prepare your CV and find an internship, so you get your first experience.",
      },
    ],
    illustration: "These images are illustrations, not real students.",
    whoTitle: "Who is it for?",
    who: "For Digital Development students at OFPPT / ISTA, 1st and 2nd year, and for students at ENSA, EMSI, CMC and EST. And for every junior developer.",
    formTitle: "Reserve your place",
    formLead: "Fill in the form and I will reply to plan your first session.",
    name: "Full name",
    contact: "WhatsApp or email",
    school: "School",
    level: "Level",
    levels: ["1st year", "2nd year", "3rd year or more", "I'm not a student"],
    goal: "Your goal",
    goals: [
      "Start from zero",
      "Build a project",
      "Prepare my EFM exams",
      "Final project",
      "Find an internship",
    ],
    message: "Message (optional)",
    messageHint: "When you are free, your question...",
    choose: "Choose",
    other: "Other",
    submit: "Send my request",
    submitShort: "Send",
    sending: "Sending...",
    submitWhatsapp: "Send on WhatsApp",
    sent: "Thank you! Your request is sent. I will reply soon.",
    failed:
      "The request was not sent. Try again, use WhatsApp, or write to me at",
    opened:
      "WhatsApp should open with your message. Nothing opened? Write to me at",
    intro: "Hi Nabil, I want to reserve a place for your online classes.",
  },
};
