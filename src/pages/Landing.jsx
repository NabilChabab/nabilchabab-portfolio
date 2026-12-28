import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Experience from "@/pages/Experience";
import Home from "@/pages/Home";
import Projects from "@/pages/Projects";
import Skills from "@/pages/Skills";
import TrainingTeaser from "@/pages/TrainingTeaser";
import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { scrollToSection } from "@/utils/scroll";

const sections = [
  { id: "home", Component: Home },
  { id: "projects", Component: Projects },
  { id: "experience", Component: Experience },
  { id: "skills", Component: Skills },
  { id: "about", Component: About },
  { id: "teaching", Component: TrainingTeaser },
  { id: "contact", Component: Contact },
];

const Landing = () => {
  const { hash } = useLocation();

  useLayoutEffect(() => {
    if (hash) scrollToSection(hash.slice(1), "instant");
  }, [hash]);

  return (
    <div className="relative">
      {sections.map(({ id, Component }) => (
        <section key={id} id={id} className="relative" aria-label={id}>
          <Component />
        </section>
      ))}
    </div>
  );
};

export default Landing;
