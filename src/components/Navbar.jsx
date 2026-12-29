import profileImg from "@/assets/me-small.jpg";
import BottomNav from "./BottomNav";
import SearchDialog from "./SearchDialog";
import ThemeToggle from "./ThemeToggle";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useGoTo } from "@/hooks/useGoTo";
import { useEffect, useMemo, useState } from "react";

const navLinks = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "/chef-series", label: "Chef Series" },
  { id: "/training", label: "Training" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const sectionIds = useMemo(() => navLinks.map((l) => l.id), []);
  const activeId = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = useGoTo();

  return (
    <>
      <header className="site-bar fixed top-0 w-full z-50">
        <div className="relative">
          <div
            className={`absolute inset-0 backdrop-blur-md transition-colors duration-300 ${
              scrolled ? "bg-chrome-strong" : "bg-chrome"
            }`}
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center">
              <div className="flex-shrink-0">
                <button
                  type="button"
                  onClick={() => goTo("home")}
                  className="flex items-center space-x-3"
                  aria-label="Go to home"
                >
                  <img
                    src={profileImg}
                    alt=""
                    width={44}
                    height={44}
                    className="h-11 w-11 rounded-full border border-hairline-strongest p-[3px]"
                    aria-hidden="true"
                  />
                  <span className="text-xl font-bold text-fg">Nabil</span>
                </button>
              </div>

              <div className="hidden xl:flex flex-1 justify-center">
                <SearchDialog />
              </div>

              <nav
                aria-label="Main"
                className="hidden lg:flex flex-shrink-0 items-center space-x-1 ml-auto xl:ml-0"
              >
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => goTo(link.id)}
                    className={`nav-link flex items-center gap-1.5 ${
                      activeId === link.id ? "nav-link-active" : ""
                    }`}
                    aria-current={activeId === link.id ? "true" : undefined}
                  >
                    {link.label}
                  </button>
                ))}

                <ThemeToggle className="ml-1" />

                <div className="xl:hidden ml-1">
                  <SearchDialog iconOnly />
                </div>
              </nav>

              <div className="flex lg:hidden items-center ml-auto gap-0.5">
                <ThemeToggle />
                <SearchDialog iconOnly />
              </div>
            </div>
          </div>
        </div>
      </header>

      <BottomNav activeId={activeId} />
    </>
  );
};

export default Navbar;
