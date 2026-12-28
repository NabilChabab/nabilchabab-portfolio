import { useLayoutEffect, useRef } from "react";

const FAILSAFE_MS = 1500;

// observed element -> functions that show what waits for it
const waiting = new Map();
let observer;

const watch = (target, show) => {
  observer ??= new IntersectionObserver(
    (entries) =>
      entries.forEach(({ isIntersecting, target: el }) => {
        const callbacks = waiting.get(el);
        callbacks?.forEach((callback) => callback(isIntersecting));
      }),
    { rootMargin: "0px 0px -8% 0px" },
  );
  if (!waiting.has(target)) waiting.set(target, new Set());
  waiting.get(target).add(show);
  observer.observe(target);

  return () => {
    const callbacks = waiting.get(target);
    callbacks?.delete(show);
    if (callbacks?.size === 0) {
      waiting.delete(target);
      observer.unobserve(target);
    }
  };
};

/**
 * Shows its content with an animation when it enters the screen, once.
 * from: "up", "left", "right" or "zoom". delay: in ms, to show cards in turn.
 * withParent: start when the parent enters, for rows that swipe sideways.
 *
 * The content is visible by default. Only this effect hides it, and it shows
 * it again if the browser never answers, so nothing can stay invisible.
 */
export const ScrollAnimation = ({
  as: Tag = "div",
  from = "up",
  delay = 0,
  withParent = false,
  children,
  ...props
}) => {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    let answered = false;
    let doneTimer;
    let unwatch = () => {};
    el.dataset.reveal = from;

    const show = () => {
      unwatch();
      el.style.transitionDelay = `${delay}ms`;
      el.dataset.revealed = "";
      doneTimer = setTimeout(reset, delay + 900);
    };
    const reset = () => {
      delete el.dataset.reveal;
      delete el.dataset.revealed;
      el.style.transitionDelay = "";
    };

    unwatch = watch(withParent ? el.parentElement : el, (visible) => {
      answered = true;
      if (visible) show();
    });
    const failsafe = setTimeout(() => {
      if (!answered) show();
    }, FAILSAFE_MS);

    return () => {
      unwatch();
      clearTimeout(failsafe);
      clearTimeout(doneTimer);
      reset();
    };
  }, [from, delay, withParent]);

  return (
    <Tag ref={ref} {...props}>
      {children}
    </Tag>
  );
};
