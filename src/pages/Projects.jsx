import project5 from "@/assets/projects_img/project5.jpg";
import project6 from "@/assets/projects_img/project6.jpg";
import project7 from "@/assets/projects_img/project7.jpg";
import project8 from "@/assets/projects_img/project8.jpg";
import project9 from "@/assets/projects_img/project9.png";
import { AosText, StaggerItem } from "@/components/ScrollAnimation";
import { ArrowUpRight, Eye, Github, X } from "lucide-react";
import { useEffect, useState } from "react";

const projects = [
  {
    id: 1,
    title: "ClassIQ",
    description:
      "ClassIQ is a platform that allows students to find the best classes for their needs. Active pedagogy — not the classic classroom. We teach languages through doing — presentations, collaboration, and real conversation — so learners leave confident, not only certified.",
    image: project5,
    github: "https://github.com/NabilChabab",
    live: "https://class-iq-chi.vercel.app/",
    tags: ["Laravel", "React Native", "Expo", "MySQL", "Docker", "Jira"],
  },
  {
    id: 2,
    title: "Diarna App",
    description:
      "Real-estate platform with a Laravel REST API, Flutter mobile app, and Vue.js admin dashboard — listings, bookings, location/price filters, secure auth, and favorites.",
    image: project7,
    github: "https://github.com/NabilChabab",
    live: "https://www.diarna.ma/",
    tags: ["Laravel", "Vue.js", "Flutter", "MySQL", "Docker", "Jira"],
  },
  {
    id: 3,
    title: "Traavellio",
    description:
      "Traavellio is a platform that allows users to discover places, itineraries, and nearby services.",
    image: project6,
    github: "https://github.com/NabilChabab",
    live: "https://agreeable-cause-691505.framer.app/",
    tags: ["Laravel", "Flutter", "Angular", "MySQL", "Google Maps", "Docker"],
  },
  {
    id: 4,
    title: "Profynd",
    description:
      "Profynd est l'ATS intelligent pour ESN, cabinets et équipes tech qui réduit jusqu'à 70 % le temps de recrutement grâce au matching IA et à un pilotage clair de vos pipelines.",
    image: project8,
    github: "https://github.com/NabilChabab",
    live: "https://profynd.fr/",
    tags: ["Laravel", "Vue.js", "MySQL", "Docker", "Cloud", "Jira" , "Vercel" , "OpenAI API"],
  },
  {
    id: 5,
    title: "ProDuck",
    description:
      "ProDuck Active Noise Cancellation ANC , Turn the world off with Probuds smart ANC. Whether you’re on a crowded train or in a noisy café, immerse yourself in pure sound without distraction.",
    image: project9,
    github: "https://github.com/NabilChabab",
    live: "https://hilarious-travelers-650333.framer.app/",
    tags: [
      "Spring Boot",
      "Angular",
      "Flutter",
      "PostgreSQL",
      "Google Maps",
      "Docker",
    ],
  },
];

const iconBtn =
  "inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline-strong bg-chrome text-fg backdrop-blur-md transition-colors hover:bg-cta hover:text-cta";

const ProjectLinks = ({ project, onPreview }) => (
  <div className="flex flex-wrap items-center gap-2">
    <button
      type="button"
      onClick={() => onPreview(project)}
      className="inline-flex h-10 items-center gap-2 rounded-full border border-hairline-strong bg-surface-2 px-4 text-sm text-muted-soft transition-all hover:border-hairline-strongest hover:bg-cta hover:text-cta"
    >
      <Eye className="h-4 w-4" />
      Preview
    </button>
    {project.github && (
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-10 items-center gap-2 rounded-full border border-hairline-strong bg-surface-2 px-4 text-sm text-muted-soft transition-all hover:border-hairline-strongest hover:bg-cta hover:text-cta"
      >
        <Github className="h-4 w-4" />
        Code
      </a>
    )}
    {project.live && (
      <a
        href={project.live}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-10 items-center gap-2 rounded-full border border-hairline-strong bg-surface-2 px-4 text-sm text-muted-soft transition-all hover:border-hairline-strongest hover:bg-cta hover:text-cta"
      >
        Live
        <ArrowUpRight className="h-4 w-4" />
      </a>
    )}
  </div>
);

const TagList = ({ tags, delayBase = 0 }) => (
  <div className="flex flex-wrap gap-2">
    {tags.map((tag, i) => (
      <AosText
        as="span"
        key={tag}
        delay={delayBase + i * 30}
        animation="zoom-in"
        className="inline-flex h-8 items-center rounded-full border border-hairline bg-surface-2 px-3 text-xs text-muted-soft"
      >
        {tag}
      </AosText>
    ))}
  </div>
);

const PreviewModal = ({ project, onClose }) => {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Preview ${project.title}`}
    >
      <button
        type="button"
        className="absolute inset-0 bg-chrome-heavy backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close preview"
      />
      <div className="relative z-10 w-full max-w-5xl overflow-hidden rounded-2xl border border-hairline-strong bg-panel-solid shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-hairline px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-fg">
              {project.title}
            </p>
            <p className="truncate text-xs text-muted">Project preview</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className={iconBtn}
                aria-label="Open GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className={iconBtn}
                aria-label="Open live site"
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className={iconBtn}
              aria-label="Close preview"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="max-h-[75vh] overflow-auto bg-page">
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="mx-auto h-auto w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const [featured, ...rest] = projects;
  const [preview, setPreview] = useState(null);

  return (
    <div className="min-h-[80vh] pt-24 px-4 max-w-6xl mx-auto pb-24">
      <AosText as="h2" className="text-4xl font-bold mb-3 gradient-text">
        Featured Projects
      </AosText>
      <AosText
        as="p"
        delay={80}
        className="text-muted mb-12 max-w-2xl text-base sm:text-lg"
      >
        Selected web and mobile products — from real estate and health to
        tourism and mobility
      </AosText>

      <StaggerItem index={0} variant="up">
        <article className="group relative mb-8 overflow-hidden rounded-2xl border border-hairline bg-surface backdrop-blur-sm transition-colors hover:border-hairline-stronger">
          <div className="grid lg:grid-cols-2">
            <div className="relative aspect-[16/11] lg:aspect-auto lg:min-h-[360px] overflow-hidden">
              <img
                src={featured.image}
                alt={featured.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-black/20 lg:to-black/60" />
              <span className="absolute left-5 top-5 inline-flex h-9 items-center rounded-full border border-hairline-stronger bg-chrome px-3 text-xs font-medium tracking-wider text-fg backdrop-blur-md">
                01 · Featured
              </span>
              <div className="absolute right-5 top-5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreview(featured)}
                  className={iconBtn}
                  aria-label={`Preview ${featured.title}`}
                >
                  <Eye className="h-4 w-4" />
                </button>
                {featured.github && (
                  <a
                    href={featured.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={iconBtn}
                    aria-label={`${featured.title} on GitHub`}
                  >
                    <Github className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
              <AosText
                as="h3"
                delay={60}
                className="text-2xl sm:text-3xl font-bold text-fg mb-3"
              >
                {featured.title}
              </AosText>
              <AosText
                as="p"
                delay={100}
                className="text-muted text-sm sm:text-base leading-relaxed mb-6"
              >
                {featured.description}
              </AosText>
              <div className="mb-7">
                <TagList tags={featured.tags} delayBase={140} />
              </div>
              <ProjectLinks project={featured} onPreview={setPreview} />
            </div>
          </div>
        </article>
      </StaggerItem>

      <div className="grid md:grid-cols-2 gap-6">
        {rest.map((project, index) => {
          const number = String(index + 2).padStart(2, "0");
          return (
            <StaggerItem key={project.id} variant="up" index={index + 1}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-surface backdrop-blur-sm transition-all duration-500 hover:border-hairline-stronger hover:bg-surface-3">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex h-8 items-center rounded-full border border-hairline-strong bg-chrome px-2.5 text-[11px] font-medium tracking-wider text-fg backdrop-blur-md">
                    {number}
                  </span>
                  <div className="absolute right-4 top-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPreview(project)}
                      className={iconBtn}
                      aria-label={`Preview ${project.title}`}
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={iconBtn}
                        aria-label={`${project.title} on GitHub`}
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <AosText
                      as="h3"
                      delay={60}
                      className="text-xl font-semibold text-fg"
                    >
                      {project.title}
                    </AosText>
                    <button
                      type="button"
                      onClick={() => setPreview(project)}
                      className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-hairline text-muted transition-colors hover:border-hairline-strongest hover:text-fg"
                      aria-label={`Preview ${project.title}`}
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </div>

                  <AosText
                    as="p"
                    delay={100}
                    className="mb-5 flex-1 text-sm leading-relaxed text-muted line-clamp-3"
                  >
                    {project.description}
                  </AosText>

                  <TagList tags={project.tags.slice(0, 4)} delayBase={120} />
                </div>
              </article>
            </StaggerItem>
          );
        })}
      </div>

      {preview && (
        <PreviewModal project={preview} onClose={() => setPreview(null)} />
      )}
    </div>
  );
};

export default Projects;
