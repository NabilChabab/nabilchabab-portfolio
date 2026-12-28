import { ScrollAnimation } from "@/components/ScrollAnimation";
import { ArrowRight, MapPin } from "lucide-react";

const experiences = [
  {
    id: 1,
    title: "Full-Stack Web Developer",
    company: "Inventiv IT",
    location: "Hybrid",
    period: "May 2024 – Present",
    type: "Full-time",
    description: [
      "Contributing to an ERP built with Laravel and Vue.js, deployed on Amazon EC2 with Laravel Vapor for continuous delivery and Rollbar for error monitoring",
      "Helping set up automated tests with Robot Framework in the CI/CD pipeline via GitHub Actions",
      "Supporting technical decisions, code reviews, refactoring, and collaboration with Product Owners on new features",
      "Helped deliver the first internal release, reducing costs by replacing third-party tools",
    ],
  },
  {
    id: 2,
    title: "Web & Mobile Development Trainer",
    company: "Freelance",
    location: "Online",
    period: "Nov 2023 – Dec 2026",
    type: "Freelance",
    description: [
      "Created and delivered online courses in web development (HTML, CSS, JavaScript, PHP, Laravel, Vue.js)",
      "Designed learning materials — videos, exercises, and practical projects — for beginner to intermediate levels",
      "Mentored learners with project reviews, Q&A sessions, and progress tracking",
      "Built custom client projects: showcase sites, business apps, and admin interfaces with Laravel, Vue.js, Tailwind CSS, and MySQL",
    ],
  },
  {
    id: 3,
    title: "Web & Mobile Developer Intern",
    company: "TECH-57",
    location: "On-site",
    period: "Apr 2022 – Aug 2022",
    type: "Internship",
    description: [
      "Collaborated with the development team to understand project needs and requirements",
      "Participated in designing and implementing front-end and back-end features to improve UX",
      "Performed testing and debugging to identify and fix technical issues",
      "Worked with the marketing team to set up traffic tracking and analytics tools",
    ],
  },
];

const Experience = () => {
  return (
    <div className="section">
      <ScrollAnimation as="h2" className="section-title">
        Kitchens I&apos;ve worked in
      </ScrollAnimation>

      <ScrollAnimation as="p" delay={100} className="section-lead">
        My professional experience, from internship to full-time.
      </ScrollAnimation>

      <div className="relative">
        <div
          className="timeline-line absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-px"
          aria-hidden="true"
        />

        <div className="space-y-0">
          {experiences.map((exp, index) => (
            <ScrollAnimation key={exp.id} from="right">
              <article className="relative grid grid-cols-[24px_1fr] sm:grid-cols-[32px_1fr] gap-4 sm:gap-8 pb-10 last:pb-0">
                <div className="relative z-10 flex justify-center pt-1.5">
                  <span
                    className={`relative flex h-3 w-3 sm:h-4 sm:w-4 items-center justify-center rounded-full border-2 ${
                      index === 0 ? "timeline-node-active" : "timeline-node"
                    }`}
                  >
                    {index === 0 && (
                      <span className="timeline-node-ping absolute inset-0 rounded-full animate-ping" />
                    )}
                  </span>
                </div>

                <div className="min-w-0 pb-2">
                  <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                    <div>
                      <p className="mb-1 text-sm text-muted">{exp.period}</p>
                      <h3 className="text-xl sm:text-2xl font-bold text-fg leading-tight">
                        {exp.title}
                      </h3>
                      <p className="mt-1 text-muted text-sm sm:text-base">
                        {exp.company}
                        <span className="mx-2 text-muted-dim">·</span>
                        {exp.type}
                      </p>
                    </div>

                    <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-hairline bg-surface-2 px-3 py-1 text-xs text-muted sm:mt-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {exp.location}
                    </div>
                  </div>

                  <div className="rounded-xl border border-hairline bg-surface p-4 sm:p-5">
                    <ul className="space-y-3">
                      {exp.description.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-muted-soft text-sm sm:text-[15px] leading-relaxed"
                        >
                          <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-dim" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
