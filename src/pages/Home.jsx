import cvPdf from "@/assets/files/cv_pdf/Nabil_CHABAB_Dev_CV-1.pdf";
import { AosText } from "@/components/ScrollAnimation";
import { VercelLogo } from "@/components/TechLogos";
import { CONTACT_INFO } from "@/config/contact";
import { fetcher, formatRepoCount, isTouchDevice } from "@/utils/helpers";
import { scrollToSection } from "@/utils/scroll";
import {
  Check,
  Copy,
  FileDown,
  Github,
  Linkedin,
  MessageCircle,
  User,
} from "lucide-react";
import AOS from "aos";
import { useEffect, useState } from "react";
import useSWR from "swr";

const GITHUB_API = `https://api.github.com/users/${import.meta.env.VITE_GITHUB_USERNAME || "NabilChabab"}`;

const Home = () => {
  const [copied, setCopied] = useState(false);

  const { data: githubData } = useSWR(GITHUB_API, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 300000,
    shouldRetryOnError: true,
    errorRetryCount: 3,
  });

  const displayRepos = formatRepoCount(githubData?.public_repos ?? 0);

  // Hero is already in view on load — replay AOS so the entrance is visible
  useEffect(() => {
    const root = document.getElementById("home");
    if (!root) return;

    const els = root.querySelectorAll("[data-aos]");
    els.forEach((el) => el.classList.remove("aos-animate"));
    void root.offsetHeight;

    const t = setTimeout(() => {
      els.forEach((el) => el.classList.add("aos-animate"));
      AOS.refresh();
    }, 80);

    return () => clearTimeout(t);
  }, []);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // silent fail
    }
  };

  const handleEmailClick = () => {
    if (isTouchDevice()) {
      window.location.href = `mailto:${CONTACT_INFO.email}`;
    } else {
      copyToClipboard();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 mt-7 sm:mt-0 md:mt-3 lg:mt-5">
      <div className="text-center relative z-10 max-w-4xl mx-auto">
        <AosText
          as="h1"
          animation="fade-up"
          delay={0}
          duration={500}
          className="text-4xl sm:text-6xl md:text-8xl font-bold mb-4 sm:mb-6 relative tracking-tighter"
        >
          Nabil Chabab
        </AosText>

        <AosText
          as="h2"
          animation="fade-up"
          delay={80}
          duration={500}
          className="text-2xl sm:text-4xl md:text-6xl font-bold mb-4 sm:mb-6 relative tracking-tighter"
        >
          Software Developer Web & Mobile
        </AosText>

        <AosText
          as="p"
          animation="fade-up"
          delay={160}
          duration={500}
          className="text-lg sm:text-xl md:text-2xl text-gray-400 mb-4 sm:mb-5 max-w-2xl mx-auto px-2 sm:px-4"
        >
          Software Developer building modern web & mobile applications with
          clean architecture and great user experience.
        </AosText>

        <AosText
          as="div"
          animation="fade-up"
          delay={240}
          duration={500}
          className="flex flex-col items-center gap-4 sm:gap-6"
        >
          <div className="flex justify-center space-x-3 sm:space-x-4">
            <a
              href={cvPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 sm:px-6 py-2.5 sm:py-3 bg-white text-black rounded-full text-sm sm:text-base font-medium hover:bg-gray-100 transition-colors flex items-center gap-2"
            >
              <FileDown className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              Download CV
            </a>
            <button
              type="button"
              onClick={() => scrollToSection("about")}
              className="px-4 sm:px-6 py-2.5 sm:py-3 bg-white/10 text-white rounded-full text-sm sm:text-base font-medium hover:bg-white/20 transition-colors flex items-center gap-2"
            >
              <User className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              About Me
            </button>
          </div>

          <button
            onClick={handleEmailClick}
            className="group relative flex items-center gap-2 py-2 pl-8 pr-4 hover:bg-transparent transition-all cursor-copy sm:cursor-pointer"
            aria-label={`Email: ${CONTACT_INFO.email}`}
          >
            <div className="absolute left-0 flex items-center">
              <div className="w-3 text-gray-500 group-hover:text-white transition-colors">
                <VercelLogo />
              </div>
              <span className="text-lg font-mono text-gray-400 ml-3 group-hover:text-white transition-colors">
                ~
              </span>
            </div>
            <span className="text-gray-400 group-hover:text-white transition-colors ml-4 sm:text-base">
              {CONTACT_INFO.email}
            </span>
            <div className="opacity-0 group-hover:opacity-100 transition-opacity ml-1 hidden sm:block">
              {copied ? (
                <Check className="w-4 h-4 text-green-500" aria-hidden="true" />
              ) : (
                <Copy
                  className="w-4 h-4 text-gray-400 hover:text-white transition-colors"
                  aria-hidden="true"
                />
              )}
            </div>
          </button>
        </AosText>

        <div className="grid grid-cols-3 justify-items-center gap-6 mt-8 sm:mt-12 max-w-xs sm:max-w-none mx-auto">
          <AosText
            as="a"
            animation="fade-up"
            delay={320}
            duration={500}
            href={CONTACT_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center group w-full"
            aria-label="Visit GitHub profile"
          >
            <div className="p-3 rounded-xl mb-2 w-full max-w-[200px] transition-transform duration-200 group-hover:-translate-y-1">
              <Github className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 group-hover:text-white transition-colors mx-auto" />
            </div>
            <span className="text-base sm:text-lg font-semibold">
              {displayRepos}
            </span>
            <span className="text-xs sm:text-sm text-gray-400">
              GitHub Projects
            </span>
          </AosText>

          <AosText
            as="a"
            animation="fade-up"
            delay={380}
            duration={500}
            href={CONTACT_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center group w-full"
            aria-label="Visit LinkedIn profile"
          >
            <div className="p-3 rounded-xl mb-2 w-full max-w-[200px] transition-transform duration-200 group-hover:-translate-y-1">
              <Linkedin className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 group-hover:text-white transition-colors mx-auto" />
            </div>
            <span className="text-base sm:text-lg font-semibold">
              {CONTACT_INFO.linkedInFollowers}
            </span>
            <span className="text-xs sm:text-sm text-gray-400">
              LinkedIn Followers
            </span>
          </AosText>

          <AosText
            as="a"
            animation="fade-up"
            delay={440}
            duration={500}
            href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center group w-full"
            aria-label="Contact via WhatsApp"
          >
            <div className="p-3 rounded-xl mb-2 w-full max-w-[200px] transition-transform duration-200 group-hover:-translate-y-1">
              <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 group-hover:text-white transition-colors mx-auto" />
            </div>
            <span className="text-base sm:text-lg font-semibold">24x7</span>
            <span className="text-xs sm:text-sm text-gray-400">
              WhatsApp Me
            </span>
          </AosText>
        </div>
      </div>
    </div>
  );
};

export default Home;
