import { PEOPLE } from "../src/config/people.js";
import { oneLine } from "./http.js";

/** What the dashboard can publish. Each function returns clean data, or an error. */
export const SECTION_TYPES = ["text", "images", "testimonials", "form"];
export const QUESTION_TYPES = ["short", "long", "choice"];

const ID = /^[a-z0-9]{1,20}$/;
// No javascript: links, and no links to another site that look like pages
const LINK = /^(https:\/\/|mailto:|#|\/(?![/\\]))/;

const line = (value, max) =>
  typeof value === "string" ? oneLine(value).slice(0, max) : "";
const text = (value, max) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";
const id = (value) => (ID.test(value) ? value : "");
const list = (value, max) => (Array.isArray(value) ? value.slice(0, max) : []);

const testimonial = (data, published) => {
  const clean = {
    name: line(data.name, 80),
    role: line(data.role, 120),
    text: text(data.text, 1000),
    photo: id(data.photo),
    consent: data.consent === true,
  };
  if (!clean.name || !clean.text) return { error: "Add a name and the words." };
  if (published && !clean.consent) {
    return { error: "Publish it only when the person said yes." };
  }
  return { data: clean };
};

const section = (data) => {
  const clean = {
    type: SECTION_TYPES.includes(data.type) ? data.type : "text",
    place: /^[a-z0-9:-]{1,60}$/.test(data.place) ? data.place : "home-contact",
    title: line(data.title, 100),
    text: text(data.text, 5000),
    images: list(data.images, 12).map(id).filter(Boolean),
    formId: id(data.formId),
    buttonLabel: line(data.buttonLabel, 40),
    buttonLink: line(data.buttonLink, 500),
  };
  if (!clean.title) return { error: "Add a title." };
  if (clean.type === "form" && !clean.formId) {
    return { error: "Choose the form to show." };
  }
  if (clean.type === "images" && !clean.images.length) {
    return { error: "Choose at least one image." };
  }
  if (clean.buttonLabel && !LINK.test(clean.buttonLink)) {
    return { error: "The button link must start with https:// or /" };
  }
  return { data: clean };
};

const form = (data) => {
  const clean = {
    title: line(data.title, 100),
    slug: line(data.slug, 60).toLowerCase(),
    intro: text(data.intro, 1000),
    button: line(data.button, 40) || "Send",
    thanks: line(data.thanks, 300) || "Thank you! I will reply soon.",
    type: Object.hasOwn(PEOPLE, data.type) ? data.type : "client",
    questions: list(data.questions, 15).map((question) => ({
      id: id(question?.id),
      label: line(question?.label, 150),
      type: QUESTION_TYPES.includes(question?.type) ? question.type : "short",
      required: question?.required === true,
      options: list(question?.options, 20)
        .map((option) => line(option, 100))
        .filter(Boolean),
    })),
  };
  if (!clean.title) return { error: "Add a title." };
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(clean.slug)) {
    return { error: "The address can have small letters, numbers and -" };
  }
  const ids = new Set(clean.questions.map((question) => question.id));
  if (ids.has("") || ids.size !== clean.questions.length) {
    return { error: "A question is not valid. Remove it and add it again." };
  }
  if (clean.questions.some((question) => !question.label)) {
    return { error: "Every question needs a text." };
  }
  if (
    clean.questions.some((q) => q.type === "choice" && q.options.length < 2)
  ) {
    return { error: "A question with choices needs at least 2 choices." };
  }
  return { data: clean };
};

export const ITEMS = { testimonial, section, form };
