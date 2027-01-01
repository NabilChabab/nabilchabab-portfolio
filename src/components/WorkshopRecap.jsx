import { ScrollAnimation } from "@/components/ScrollAnimation";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { lastWorkshop as t } from "@/config/workshop";
import { whatsappLink } from "@/utils/helpers";

/** What the last workshop looked like. children: under it, such as reviews. */
const WorkshopRecap = ({ children }) => (
  <div className="section">
    <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
      <ScrollAnimation from="left">
        <p className="font-semibold text-accent">{t.badge}</p>
        <h2 className="section-title mt-2">{t.title}</h2>
        <p className="mt-5 text-xl font-semibold text-fg">{t.when}</p>
        <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted-soft">
          {t.text}
        </p>
        <a
          href={whatsappLink(t.nextText)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp mt-8"
        >
          <WhatsAppIcon className="h-5 w-5" />
          {t.next}
        </a>
      </ScrollAnimation>
      <ScrollAnimation from="right">
        <figure>
          <img
            src={t.image}
            alt={t.alt}
            width={t.width}
            height={t.height}
            loading="lazy"
            className="w-full rounded-2xl border border-hairline-strongest"
          />
          <figcaption className="mt-3 text-center text-sm text-muted">
            {t.caption}
          </figcaption>
        </figure>
      </ScrollAnimation>
    </div>
    {children}
  </div>
);

export default WorkshopRecap;
