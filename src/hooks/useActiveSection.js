import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

/** Nav id of the current page, or of the section in the middle of the screen. */
export const useActiveSection = (sectionIds) => {
  const { pathname } = useLocation();
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    if (pathname === "/") setActiveId(null);
    else if (pathname.startsWith("/projects/")) setActiveId("projects");
    else setActiveId(`/${pathname.split("/")[1]}`);

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, target }) => {
          if (isIntersecting) setActiveId(target.id);
          else setActiveId((prev) => (prev === target.id ? null : prev));
        }),
      { rootMargin: "-45% 0px -54% 0px" },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sectionIds, pathname]);

  return activeId;
};
