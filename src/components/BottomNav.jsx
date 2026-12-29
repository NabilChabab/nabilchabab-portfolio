import { useGoTo } from "@/hooks/useGoTo";
import { ChefHat, GraduationCap, Home, LayoutGrid } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

// Only the main pages, the other sections are on the home page
const links = [
  { id: "home", label: "Home", Icon: Home },
  { id: "projects", label: "Projects", Icon: LayoutGrid },
  { id: "/training", label: "Training", Icon: GraduationCap },
  { id: "/chef-series", label: "Chef Series", Icon: ChefHat },
];

/** Floating icon bar for phones and tablets. */
const BottomNav = ({ activeId }) => {
  const goTo = useGoTo();
  const { pathname } = useLocation();
  const [tappedId, setTappedId] = useState(null);

  // The tapped icon stays active until the page stops scrolling, so the shape
  // goes straight to it instead of following the sections on the way
  useEffect(() => {
    if (!tappedId) return undefined;
    const release = () => setTappedId(null);
    let timer = setTimeout(release, 1000);
    const onScroll = () => {
      clearTimeout(timer);
      timer = setTimeout(release, 200);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [tappedId]);

  // Every home section except Projects belongs to the Home icon
  const pageId =
    pathname === "/" && activeId !== "projects" ? "home" : activeId;
  const index = links.findIndex(({ id }) => id === (tappedId ?? pageId));

  // Appears in place the first time, then slides
  const [shape, setShape] = useState(null);
  if (index >= 0 && index !== shape?.index) {
    setShape({ index, direction: index > shape?.index ? "right" : "left" });
  }

  return (
    <nav aria-label="Main" className="bottom-nav lg:hidden">
      <ul className="relative flex">
        {shape && (
          <li
            aria-hidden="true"
            className="bottom-nav-shape"
            data-direction={shape.direction}
            style={{
              left: `${(shape.index * 100) / links.length}%`,
              right: `${((links.length - 1 - shape.index) * 100) / links.length}%`,
              opacity: index < 0 ? 0 : 1,
            }}
          />
        )}
        {links.map(({ id, label, Icon }, i) => (
          <li key={id} className="relative flex-1">
            <button
              type="button"
              onClick={() => {
                setTappedId(id);
                goTo(id);
              }}
              className="bottom-nav-link"
              aria-label={label}
              aria-current={i === index ? "true" : undefined}
            >
              <Icon className="h-[22px] w-[22px]" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default BottomNav;
