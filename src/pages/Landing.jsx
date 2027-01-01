import CustomSections from "@/components/CustomSections";
import WorkshopRecap from "@/components/WorkshopRecap";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Experience from "@/pages/Experience";
import Home from "@/pages/Home";
import Projects from "@/pages/Projects";
import Skills from "@/pages/Skills";
import TrainingTeaser from "@/pages/TrainingTeaser";
import { Fragment, useEffect, useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { useContent } from "@/utils/content";
import { scrollToSection } from "@/utils/scroll";

// after: where sections from the dashboard appear (config/places.js)
const sections = [
  { id: "home", Component: Home },
  { id: "projects", Component: Projects, after: "home-projects" },
  { id: "experience", Component: Experience },
  { id: "skills", Component: Skills },
  { id: "about", Component: About, after: "home-teaching" },
  { id: "teaching", Component: TrainingTeaser },
  { id: "workshop", Component: WorkshopRecap, after: "home-contact" },
  { id: "contact", Component: Contact },
];

const Landing = () => {
  const { hash } = useLocation();

  useLayoutEffect(() => {
    if (hash) scrollToSection(hash.slice(1), "instant");
  }, [hash]);

  // Sections from the dashboard arrive later and push the rest down: go to the
  // right place again, unless the visitor has already moved
  const content = useContent();
  const moved = useRef(false);
  useEffect(() => {
    const stop = () => (moved.current = true);
    const moves = ["wheel", "touchstart", "keydown", "pointerdown"];
    moves.forEach((type) => window.addEventListener(type, stop));
    return () =>
      moves.forEach((type) => window.removeEventListener(type, stop));
  }, []);
  useLayoutEffect(() => {
    const target = window.location.hash.slice(1);
    if (content?.sections.length && target && !moved.current) {
      scrollToSection(target, "instant");
    }
  }, [content]);

  return (
    <div className="relative">
      {sections.map(({ id, Component, after }) => (
        <Fragment key={id}>
          <section id={id} className="relative" aria-label={id}>
            <Component />
          </section>
          {after && <CustomSections place={after} />}
        </Fragment>
      ))}
    </div>
  );
};

export default Landing;
