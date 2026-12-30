import { BASE_URL, PAGES } from "@/config/pages";
import { findProject } from "@/config/projects";
import { findPost } from "@/config/series";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const HOME = {
  title: "Nabil Chabab - Software Developer Web & Mobile",
  description:
    "Nabil Chabab — Software Developer specializing in web & mobile applications. Based in Morocco.",
};

/** Title and description of a page, or null for the home page and unknown pages. */
const findPage = (pathname) => {
  const [, section, slug] = pathname.split("/");
  const project = section === "projects" && findProject(slug);
  if (project) {
    return {
      title: `${project.name} - Nabil Chabab`,
      description: project.tagline,
    };
  }
  const post = section === "chef-series" && findPost(slug);
  if (post) {
    return {
      title: `${post.title} Chef's Code #${post.number} - Nabil Chabab`,
      description: post.teaser,
    };
  }
  return PAGES[pathname.replace(/\/$/, "")] ?? null;
};

const setAttr = (selector, name, value) =>
  document.querySelector(selector)?.setAttribute(name, value);

export const useSEO = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = findPage(pathname);
    const { title, description } = page ?? HOME;
    const url = page ? `${BASE_URL}${pathname}` : BASE_URL;

    document.title = title;
    setAttr('meta[name="description"]', "content", description);
    setAttr('meta[property="og:title"]', "content", title);
    setAttr('meta[property="og:description"]', "content", description);
    setAttr('meta[property="og:url"]', "content", url);
    setAttr('link[rel="canonical"]', "href", url);
  }, [pathname]);
};
