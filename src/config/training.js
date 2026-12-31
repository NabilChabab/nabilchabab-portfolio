import exam from "@/assets/training/exam.webp";
import intern from "@/assets/training/intern.webp";
import project from "@/assets/training/project.webp";
import zero from "@/assets/training/zero.webp";

export const schools = ["OFPPT / ISTA", "ENSA", "EMSI", "CMC", "EST"];

/** All the text of the Training page. */
export const training = {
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
};
