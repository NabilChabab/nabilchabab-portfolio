import profileImg from "@/assets/me-small.jpg";
import { CONTACT_INFO } from "@/config/contact";
import { useGoTo } from "@/hooks/useGoTo";
import { Github, Linkedin, Mail, Phone } from "lucide-react";

const pageLinks = [
  { name: "Projects", id: "projects" },
  { name: "Experience", id: "experience" },
  { name: "Skills", id: "skills" },
  { name: "About", id: "about" },
  { name: "Chef Series", id: "/chef-series" },
  { name: "Training", id: "/training" },
  { name: "Contact", id: "contact" },
];

const Footer = () => {
  const goTo = useGoTo();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer relative mt-24">
      <div className="absolute inset-0 bg-chrome-mid" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 py-12">
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => goTo("home")}
              className="flex items-center space-x-3"
            >
              <img
                src={profileImg}
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 rounded-full border border-hairline-strongest p-[3px]"
                aria-hidden="true"
              />
              <span className="text-xl font-bold text-fg">Nabil Chabab</span>
            </button>
            <p className="text-sm text-muted">
              Software Developer, Web & Mobile, based in Morocco.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-fg">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-sm text-muted hover:text-fg transition-colors flex items-center gap-2"
                  aria-label="Email Nabil Chabab"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="text-sm text-muted hover:text-fg transition-colors flex items-center gap-2"
                  aria-label="Call Nabil Chabab"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  {CONTACT_INFO.phone}
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-fg">Quick Links</h3>
            <ul className="space-y-2">
              {pageLinks.map(({ id, name }) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => goTo(id)}
                    className="text-sm text-muted hover:text-fg transition-colors"
                  >
                    {name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-fg">Social</h3>
            <div className="flex space-x-4">
              <a
                href={CONTACT_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-fg transition-colors"
                aria-label="GitHub profile"
              >
                <Github className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-fg transition-colors"
                aria-label="LinkedIn profile"
              >
                <Linkedin className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-muted hover:text-fg transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-hairline py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted">
              © {currentYear} Nabil Chabab. All rights reserved.
            </p>
            <p className="mt-4 text-sm text-muted md:mt-0">
              Cooked in Morocco.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
