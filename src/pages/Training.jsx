import profileImg from "@/assets/me-512.webp";
import CustomSections from "@/components/CustomSections";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import TrainingForm from "@/components/TrainingForm";
import Testimonials from "@/components/Testimonials";
import Workshop from "@/components/Workshop";
import WorkshopRecap from "@/components/WorkshopRecap";
import { useContent } from "@/utils/content";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { schools, training as t } from "@/config/training";
import { isWorkshopOpen, workshop } from "@/config/workshop";
import { whatsappLink } from "@/utils/helpers";
import { scrollToSection } from "@/utils/scroll";
import { ArrowDown, Check } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const Training = () => {
  const { hash } = useLocation();
  const [workshopOpen] = useState(isWorkshopOpen);
  const content = useContent();

  // Shared links such as /training#workshop open at the right place
  useEffect(() => {
    if (!hash) return undefined;
    let active = true;
    const stop = () => (active = false);
    const show = () => active && scrollToSection(hash.slice(1), "instant");
    show();
    // Again when the fonts are in, as the text above changes height,
    // unless the visitor has already moved
    document.fonts?.ready.then(show);
    const moves = ["wheel", "touchstart", "keydown"];
    moves.forEach((type) => window.addEventListener(type, stop));
    return () => {
      stop();
      moves.forEach((type) => window.removeEventListener(type, stop));
    };
  }, [hash]);

  const whatsappButton = (
    <a
      href={whatsappLink(t.whatsappText)}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-whatsapp"
    >
      <WhatsAppIcon className="h-5 w-5" />
      {t.whatsapp}
    </a>
  );

  return (
    <div>
      <header className="mx-auto flex max-w-4xl flex-col items-center px-4 pt-24 text-center sm:px-6">
        {workshopOpen && (
          <button
            type="button"
            onClick={() => scrollToSection("workshop")}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-hairline-strongest px-5 py-2 text-sm font-semibold text-fg hover:bg-ghost"
          >
            <span>
              <span className="text-accent">{workshop.badge}</span>
              {": "}
              {workshop.whenShort}
            </span>
            <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        )}
        <ScrollAnimation from="zoom">
          <img
            src={profileImg}
            alt="Nabil Chabab"
            width={224}
            height={224}
            className="mt-6 h-48 w-48 rounded-full border border-hairline-strongest p-1.5 sm:h-56 sm:w-56"
          />
        </ScrollAnimation>
        <ScrollAnimation
          as="h1"
          delay={100}
          className="font-display mt-8 text-6xl text-fg sm:text-8xl"
        >
          {t.title}
        </ScrollAnimation>
        <ScrollAnimation
          as="p"
          delay={180}
          className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-soft"
        >
          {t.lead}
        </ScrollAnimation>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-7 gap-y-2 text-fg">
          {t.facts.map((fact) => (
            <li key={fact} className="flex items-center gap-2">
              <Check className="h-4 w-4 text-accent" aria-hidden="true" />
              {fact}
            </li>
          ))}
        </ul>
        <div className="btn-row mt-8 w-full justify-center">
          <button
            type="button"
            onClick={() => scrollToSection("reserve")}
            className="btn btn-primary"
          >
            {t.reserve}
          </button>
          {whatsappButton}
        </div>
      </header>

      {workshopOpen && <Workshop t={workshop} />}

      <section className="section">
        <ScrollAnimation as="h2" className="section-title text-center">
          {t.offersTitle}
        </ScrollAnimation>
        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {t.offers.map((offer, index) => (
            <ScrollAnimation
              key={offer.title}
              from={index % 2 ? "right" : "left"}
            >
              <img
                src={offer.image}
                alt={offer.alt}
                width={1280}
                height={800}
                loading="lazy"
                className="w-full rounded-2xl border border-hairline"
              />
              <h3 className="font-display mt-6 text-3xl text-fg sm:text-4xl">
                {offer.title}
              </h3>
              <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted-soft">
                {offer.text}
              </p>
            </ScrollAnimation>
          ))}
        </div>
        <p className="mt-10 text-center text-sm text-muted">{t.illustration}</p>
      </section>

      <section className="section text-center">
        <ScrollAnimation as="h2" className="section-title">
          {t.whoTitle}
        </ScrollAnimation>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-soft">
          {t.who}
        </p>
        <ul className="mt-8 flex flex-wrap justify-center gap-x-10 gap-y-4">
          {schools.map((school) => (
            <li key={school} className="font-display text-3xl text-fg">
              {school}
            </li>
          ))}
        </ul>
      </section>

      {!workshopOpen && (
        <section id="workshop" aria-label="Last workshop">
          <WorkshopRecap>
            {content?.testimonials.length > 0 && (
              <Testimonials
                items={content.testimonials}
                images={content.images}
              />
            )}
          </WorkshopRecap>
        </section>
      )}

      <CustomSections place="training" />

      <section id="reserve" className="section">
        <div className="mx-auto max-w-3xl">
          <ScrollAnimation as="h2" className="section-title text-center">
            {t.formTitle}
          </ScrollAnimation>
          <p className="mx-auto mb-10 mt-5 max-w-xl text-center text-lg text-muted-soft">
            {t.formLead}
          </p>
          <ScrollAnimation>
            <TrainingForm t={t} />
          </ScrollAnimation>
        </div>
      </section>
    </div>
  );
};

export default Training;
