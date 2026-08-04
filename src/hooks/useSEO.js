import { useEffect } from "react";

const BASE_URL = "https://nabilchabab.vercel.app";

const META = {
  title: "Nabil Chabab - Software Developer Web & Mobile",
  description:
    "Nabil Chabab — Software Developer specializing in web & mobile applications. Based in Morocco.",
};

export const useSEO = () => {
  useEffect(() => {
    document.title = META.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", META.description);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", META.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", META.description);
    document
      .querySelector('meta[property="og:url"]')
      ?.setAttribute("content", BASE_URL);
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", BASE_URL);
  }, []);
};
