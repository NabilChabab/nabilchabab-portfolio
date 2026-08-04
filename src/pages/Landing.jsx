import About from "@/pages/About";
import Certificates from "@/pages/Certificates";
import Contact from "@/pages/Contact";
import Education from "@/pages/Education";
import Experience from "@/pages/Experience";
import Home from "@/pages/Home";
import Projects from "@/pages/Projects";
import Skills from "@/pages/Skills";
import { useEffect } from "react";
import { scrollToSection } from "@/utils/scroll";

const sections = [
  { id: "home", Component: Home },
  { id: "about", Component: About },
  { id: "education", Component: Education },
  { id: "experience", Component: Experience },
  { id: "skills", Component: Skills },
  { id: "projects", Component: Projects },
  { id: "languages", Component: Certificates },
  { id: "contact", Component: Contact },
];

const Landing = () => {
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      requestAnimationFrame(() => scrollToSection(hash));
    }
  }, []);

  return (
    <div className="relative">
      {sections.map(({ id, Component }) => (
        <section
          key={id}
          id={id}
          className="scroll-mt-20 relative"
          aria-label={id}
        >
          <Component />
        </section>
      ))}
    </div>
  );
};

export default Landing;
