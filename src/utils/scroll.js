export const scrollToSection = (id, behavior) => {
  const el = document.getElementById(id);
  if (!el) return;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  el.scrollIntoView({
    behavior: behavior ?? (prefersReduced ? "auto" : "smooth"),
    block: "start",
  });

  if (window.history.replaceState) {
    window.history.replaceState(window.history.state, "", `#${id}`);
  }
};
