import SearchDialog from "./SearchDialog";
import ThemeToggle from "./ThemeToggle";
import { useActiveSection } from "@/hooks/useActiveSection";
import { scrollToSection } from "@/utils/scroll";
import { Menu, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "languages", label: "Languages" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);
  const sectionIds = useMemo(() => navLinks.map((l) => l.id), []);
  const activeId = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  const goTo = (id) => {
    scrollToSection(id);
    setIsMenuOpen(false);
  };

  return (
    <nav ref={menuRef} className="fixed top-0 w-full z-50">
      <div className="relative">
        <div
          className={`absolute inset-0 backdrop-blur-xl transition-colors duration-300 ${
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
                  src={`${import.meta.env.BASE_URL}favicon-32x32.png`}
                  alt=""
                  className="w-8 h-8 rounded-full object-cover"
                  aria-hidden="true"
                />
                <span className="text-xl font-bold text-fg">Nabil</span>
              </button>
            </div>

            <div className="hidden lg:flex flex-1 justify-center">
              <SearchDialog />
            </div>

            <div className="hidden md:flex flex-shrink-0 items-center space-x-1 ml-auto lg:ml-0">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => goTo(link.id)}
                  className={`nav-link flex items-center gap-1.5 ${
                    activeId === link.id
                      ? "nav-link-active"
                      : ""
                  }`}
                  aria-current={activeId === link.id ? "true" : undefined}
                >
                  {link.label}
                </button>
              ))}

              <ThemeToggle className="ml-1" />

              <div className="lg:hidden ml-1">
                <SearchDialog iconOnly />
              </div>
            </div>

            <div className="flex md:hidden items-center ml-auto gap-0.5">
              <ThemeToggle />
              <SearchDialog iconOnly />
              <button
                className="p-2 text-muted hover:text-fg transition-colors"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6" aria-hidden="true" />
                ) : (
                  <Menu className="w-6 h-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-chrome-strong backdrop-blur-xl">
            <div className="px-4 pt-2 pb-3 space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => goTo(link.id)}
                  className={`w-full text-left flex items-center gap-2 px-3 py-2 text-muted hover:text-fg transition-colors ${
                    activeId === link.id
                      ? "bg-ghost backdrop-blur-sm text-fg"
                      : ""
                  }`}
                  aria-current={activeId === link.id ? "true" : undefined}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
