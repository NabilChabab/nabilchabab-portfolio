import Avatar from "@/components/Avatar";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import { Quote } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

const FIRST = 6;

/** One review. Long ones are cut after five lines, until "Show more". */
export const Testimonial = ({ item, images }) => {
  const id = useId();
  const words = useRef(null);
  const [open, setOpen] = useState(false);
  const [isLong, setIsLong] = useState(false);

  useEffect(() => {
    if (open) return undefined;
    const text = words.current;
    const measure = () => setIsLong(text.scrollHeight > text.clientHeight + 2);
    const observer = new ResizeObserver(measure);
    observer.observe(text);
    // The last font can change the number of lines
    document.fonts.ready.then(measure);
    return () => observer.disconnect();
  }, [open, item.text]);

  return (
    <figure className="flex h-full flex-col rounded-2xl border border-hairline bg-panel p-6">
      <figcaption className="flex items-center gap-3">
        <Avatar
          name={item.name}
          photo={images[item.photo] && item.photo}
          size="big"
        />
        <span className="min-w-0 grow">
          <span className="block truncate font-semibold text-fg">
            {item.name}
          </span>
          {item.role && (
            <span className="block truncate text-sm text-muted">
              {item.role}
            </span>
          )}
        </span>
        <Quote
          className="h-6 w-6 shrink-0 self-start text-[var(--accent)]"
          aria-hidden="true"
        />
      </figcaption>
      <blockquote
        ref={words}
        id={id}
        dir="auto"
        className={`mt-5 whitespace-pre-line break-words leading-relaxed text-fg ${open ? "" : "line-clamp-5"}`}
      >
        {item.text}
      </blockquote>
      {(isLong || open) && (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
          className="mt-1 min-h-11 self-start font-semibold text-fg underline decoration-[var(--accent)] decoration-2 underline-offset-4"
        >
          {open ? "Show less" : "Show more"}
          <span className="sr-only"> of the review by {item.name}</span>
        </button>
      )}
    </figure>
  );
};

/** The reviews of a section. One alone is wider, then two or three in a row. */
const Testimonials = ({ items, images }) => {
  const [all, setAll] = useState(false);
  const columns = [
    "max-w-2xl",
    "md:grid-cols-2",
    "md:grid-cols-2 lg:grid-cols-3",
  ][Math.min(items.length, 3) - 1];
  return (
    <>
      <div className={`mt-10 grid grid-cols-1 gap-5 ${columns}`}>
        {(all ? items : items.slice(0, FIRST)).map((item, index) => (
          <ScrollAnimation
            key={item.id}
            delay={(index % 3) * 100}
            className="min-w-0"
          >
            <Testimonial item={item} images={images} />
          </ScrollAnimation>
        ))}
      </div>
      {items.length > FIRST && !all && (
        <button
          type="button"
          onClick={() => setAll(true)}
          className="btn btn-ghost mt-8"
        >
          Show all {items.length} reviews
        </button>
      )}
    </>
  );
};

export default Testimonials;
