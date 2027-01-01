import CustomForm from "@/components/CustomForm";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import Testimonials from "@/components/Testimonials";
import { useContent } from "@/utils/content";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Picture = ({ id, image, className = "" }) => (
  <img
    src={`/media/${id}`}
    alt={image.alt}
    width={image.width}
    height={image.height}
    loading="lazy"
    className={`w-full rounded-2xl border border-hairline ${className}`}
  />
);

const ActionButton = ({ label, link }) => {
  const content = (
    <>
      {label}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </>
  );
  const className = "btn btn-primary mt-8";
  return link.startsWith("/") ? (
    <Link to={link} className={className}>
      {content}
    </Link>
  ) : (
    <a
      href={link}
      className={className}
      {...(link.startsWith("https:") && {
        target: "_blank",
        rel: "noopener noreferrer",
      })}
    >
      {content}
    </a>
  );
};

/** Wide images in two columns, phone screens in up to four. */
const Gallery = ({ ids, images }) => {
  const shown = ids.filter((id) => images[id]);
  const isTall = (id) => images[id].height > images[id].width;
  const wide = shown.filter((id) => !isTall(id));
  const tall = shown.filter(isTall);
  return (
    <div className="mt-10 grid gap-6">
      {wide.length > 0 && (
        <div
          className={`grid gap-6 ${wide.length > 1 ? "sm:grid-cols-2" : ""}`}
        >
          {wide.map((id) => (
            <Picture key={id} id={id} image={images[id]} />
          ))}
        </div>
      )}
      {tall.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
          {tall.map((id) => (
            <Picture key={id} id={id} image={images[id]} />
          ))}
        </div>
      )}
    </div>
  );
};

/**
 * One section made in the dashboard, which also uses it for the preview.
 * compact: inside a project page, which has its own margins and smaller titles.
 */
export const SectionView = ({ section, content, compact, preview }) => {
  const { type, title, text, images, buttonLabel, buttonLink } = section;
  const { testimonials, forms, images: library } = content;
  const form = forms.find(({ id }) => id === section.formId);
  // Nothing to show yet: no title alone in the middle of the page
  if (type === "testimonials" && !testimonials.length) return null;
  if (type === "form" && !form) return null;

  const side =
    type === "form"
      ? "form"
      : type === "text" && library[images[0]]
        ? "image"
        : null;

  return (
    <section
      id={`s-${section.id}`}
      aria-label={title}
      className={compact ? "mt-16" : "section"}
    >
      <div
        className={
          side ? "grid items-center gap-10 lg:grid-cols-2 lg:gap-16" : ""
        }
      >
        <ScrollAnimation from={side ? "left" : "up"}>
          <h2
            className={
              compact ? "font-display text-3xl text-fg" : "section-title"
            }
          >
            {title}
          </h2>
          {text && (
            <p className="mt-5 max-w-2xl whitespace-pre-line text-lg leading-relaxed text-muted-soft">
              {text}
            </p>
          )}
          {buttonLabel && buttonLink && (
            <ActionButton label={buttonLabel} link={buttonLink} />
          )}
        </ScrollAnimation>
        {side === "image" && (
          <ScrollAnimation from="right">
            <Picture id={images[0]} image={library[images[0]]} />
          </ScrollAnimation>
        )}
        {side === "form" && (
          <ScrollAnimation from="right">
            <CustomForm form={form} preview={preview} />
          </ScrollAnimation>
        )}
      </div>
      {type === "images" && <Gallery ids={images} images={library} />}
      {type === "testimonials" && (
        <Testimonials items={testimonials} images={library} />
      )}
    </section>
  );
};

/** The published sections of one place of the site (config/places.js). */
const CustomSections = ({ place, compact }) => {
  const content = useContent();
  return content?.sections
    .filter((section) => section.place === place)
    .map((section) => (
      <SectionView
        key={section.id}
        section={section}
        content={content}
        compact={compact}
      />
    ));
};

export default CustomSections;
