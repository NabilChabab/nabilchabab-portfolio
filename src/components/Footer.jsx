import { CONTACT_INFO } from "@/config/contact";
import { AosText } from "@/components/ScrollAnimation";
import { scrollToSection } from "@/utils/scroll";
import { Github, Linkedin, Mail, Phone } from "lucide-react";

const pageLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Education", id: "education" },
  { name: "Experience", id: "experience" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Languages", id: "languages" },
  { name: "Contact", id: "contact" },
];

const column1 = pageLinks.slice(0, 3);
const column2 = pageLinks.slice(3, 6);
const column3 = pageLinks.slice(6, 8);

const FooterLink = ({ id, name }) => (
  <button
    type="button"
    onClick={() => scrollToSection(id)}
    className="block text-sm text-gray-400 hover:text-white transition-colors mb-2 text-left"
  >
    {name}
  </button>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-24">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 py-12">
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => scrollToSection("home")}
              className="flex items-center space-x-3"
            >
              <img
                src={`${import.meta.env.BASE_URL}favicon-32x32.png`}
                alt=""
                className="w-8 h-8 rounded-full object-cover"
                aria-hidden="true"
              />
              <span className="text-xl font-bold text-white">Nabil Chabab</span>
            </button>
            <AosText as="p" delay={60} className="text-sm text-gray-400">
              Software Developer — Web & Mobile, based in Morocco.
            </AosText>
          </div>

          <div className="space-y-4">
            <AosText as="h3" delay={80} className="text-sm font-semibold text-white">
              Contact
            </AosText>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-2"
                  aria-label="Email Nabil Chabab"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-2"
                  aria-label="Call Nabil Chabab"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  {CONTACT_INFO.phone}
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <AosText as="h3" delay={100} className="text-sm font-semibold text-white">
              Quick Links
            </AosText>
            <div className="grid grid-cols-3 gap-x-6 gap-y-3">
              <div>
                {column1.map((link) => (
                  <FooterLink key={link.id} {...link} />
                ))}
              </div>
              <div>
                {column2.map((link) => (
                  <FooterLink key={link.id} {...link} />
                ))}
              </div>
              <div>
                {column3.map((link) => (
                  <FooterLink key={link.id} {...link} />
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <AosText as="h3" delay={120} className="text-sm font-semibold text-white">
              Social
            </AosText>
            <div className="flex space-x-4">
              <a
                href={CONTACT_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="GitHub profile"
              >
                <Github className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="LinkedIn profile"
              >
                <Linkedin className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400">
              © {currentYear} Nabil Chabab. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <span className="text-sm text-gray-400 flex items-center gap-2">
                <svg
                  className="w-3 h-3"
                  fill="currentColor"
                  viewBox="0 0 32 32"
                  aria-hidden="true"
                >
                  <path d="M12 1L24 22H0L12 1Z" />
                </svg>
                Nabil&apos;s Portfolio
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
