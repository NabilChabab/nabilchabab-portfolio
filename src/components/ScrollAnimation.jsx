import { useLayoutEffect, useRef } from "react";

const VARIANT_MAP = {
  up: "fade-up",
  scale: "zoom-in",
  left: "fade-right",
  right: "fade-left",
  fade: "fade-in",
  down: "fade-down",
};

const AOS_CLASSES = ["aos-init", "aos-animate"];

/** Keep AOS-managed classes when React rewrites className on re-render. */
const mergeAosClasses = (el, className) => {
  if (!el) return;
  const kept = AOS_CLASSES.filter((c) => el.classList.contains(c));
  el.className = [className, ...kept].filter(Boolean).join(" ");
};

export const AosText = ({
  as: Tag = "div",
  children,
  className,
  animation = "fade-up",
  delay = 0,
  duration = 450,
  ...props
}) => {
  const ref = useRef(null);

  useLayoutEffect(() => {
    mergeAosClasses(ref.current, className);
  });

  return (
    <Tag
      ref={ref}
      className={className}
      data-aos={animation}
      data-aos-delay={delay}
      data-aos-duration={duration}
      {...props}
    >
      {children}
    </Tag>
  );
};

export const ScrollAnimation = ({
  children,
  className,
  variant = "up",
  delay = 0,
  duration = 450,
}) => {
  const aos = VARIANT_MAP[variant] ?? "fade-up";
  const delayMs = typeof delay === "number" && delay < 10 ? delay * 1000 : delay;
  const ref = useRef(null);

  useLayoutEffect(() => {
    mergeAosClasses(ref.current, className);
  });

  return (
    <div
      ref={ref}
      className={className}
      data-aos={aos}
      data-aos-delay={Math.round(delayMs)}
      data-aos-duration={duration}
    >
      {children}
    </div>
  );
};

export const Stagger = ({ children, className }) => (
  <div className={className}>{children}</div>
);

export const StaggerItem = ({
  children,
  className,
  variant = "up",
  index = 0,
  duration = 450,
}) => {
  const aos = VARIANT_MAP[variant] ?? "fade-up";
  const ref = useRef(null);

  useLayoutEffect(() => {
    mergeAosClasses(ref.current, className);
  });

  return (
    <div
      ref={ref}
      className={className}
      data-aos={aos}
      data-aos-delay={index * 60}
      data-aos-duration={duration}
    >
      {children}
    </div>
  );
};
