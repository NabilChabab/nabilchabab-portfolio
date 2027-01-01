/** Titles and descriptions of the pages, also used by vite.config.js at build time. */
export const BASE_URL = "https://nabilchabab.tech";

export const PAGES = {
  "/training": {
    title: "Online web development classes, 1 to 1 - Nabil Chabab",
    description:
      "1-to-1 online classes for students at OFPPT ISTA, ENSA, EMSI, CMC and EST: the basics, real projects, EFM exams, final project and internship.",
  },
  "/review": {
    title: "How was it? - Nabil Chabab",
    description: "Worked or learned with me? Leave me a few words.",
    image: "review",
  },
  "/chef-series": {
    title: "Chef Series - Nabil Chabab",
    description:
      "Short lessons about building web and mobile apps, told from the kitchen.",
  },
};

/** Used by the browser (useSEO) and by vite.config.js. */
export const projectPage = ({ name, tagline }) => ({
  title: `${name} - Nabil Chabab`,
  description: tagline,
});
export const postPage = ({ title, number, teaser }) => ({
  title: `${title} Chef's Code #${number} - Nabil Chabab`,
  description: teaser,
});
