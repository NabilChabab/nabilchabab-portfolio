import cvPdf from "@/assets/files/cv_pdf/Nabil_Chabab_CV.pdf";
import chef from "@/assets/chef.webp";
import Ticket from "@/components/Ticket";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { CONTACT_INFO } from "@/config/contact";
import { scrollToSection } from "@/utils/scroll";
import { ArrowDown, FileDown, Github, Linkedin } from "lucide-react";

const socials = [
  { label: "GitHub", href: CONTACT_INFO.github, Icon: Github },
  { label: "LinkedIn", href: CONTACT_INFO.linkedin, Icon: Linkedin },
  {
    label: "WhatsApp",
    href: `https://wa.me/${CONTACT_INFO.whatsapp}`,
    Icon: WhatsAppIcon,
  },
];

const Home = () => (
  <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pt-24 sm:px-6 lg:min-h-screen lg:grid-cols-[1.1fr_1fr] lg:gap-6 lg:px-8 lg:pt-16">
    <div className="hero-enter">
      <h1 className="font-display whitespace-nowrap text-[min(18vw,8.5rem)] text-fg lg:text-[clamp(4.5rem,11vw,10rem)]">
        Nabil <br className="hidden lg:inline" />
        Chabab
      </h1>
      <p className="mt-5 text-2xl font-semibold text-accent sm:text-3xl">
        Software Developer, Web &amp; Mobile
      </p>
      <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted-soft">
        I cook web platforms, mobile apps and the APIs behind them. A lot of my
        apps are live on the stores, and more are on the stove.
      </p>

      <div className="btn-row mt-8">
        <button
          type="button"
          onClick={() => scrollToSection("projects")}
          className="btn btn-primary"
        >
          See my projects
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </button>
        <a
          href={cvPdf}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost"
        >
          <FileDown className="h-4 w-4" aria-hidden="true" />
          Download CV
        </a>
      </div>

      <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
        {socials.map(({ label, href, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>

    <div className="hero-stage hero-enter">
      <img
        src={chef}
        alt="Cartoon of Nabil Chabab"
        width={780}
        height={795}
        decoding="async"
        className="hero-chef"
      />
      <Ticket
        className="hero-ticket"
        title="TODAY'S MENU"
        lines={["1x web platform", "1x mobile app", "1x clean API"]}
        note="Served hot"
      />
    </div>
  </div>
);

export default Home;
