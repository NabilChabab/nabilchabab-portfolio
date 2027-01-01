import { projects } from "./projects";

/** Where a section from the dashboard can appear: id -> name. */
export const PLACES = {
  "home-projects": "Home page, after the projects",
  "home-teaching": "Home page, before “I also teach”",
  "home-contact": "Home page, before the contact form",
  training: "Training page, before the reservation form",
  ...Object.fromEntries(
    projects.map(({ slug, name }) => [
      `project:${slug}`,
      `Project page: ${name}`,
    ]),
  ),
};
