import { AosText, StaggerItem } from "@/components/ScrollAnimation";
import { ArrowRight, Briefcase, MapPin } from "lucide-react";

const experiences = [
  {
    id: 1,
    title: "Full-Stack Web Developer",
    company: "Inventiv-IT",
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
    period: "Nov 2023 – Jan 2025",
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
    <div className="min-h-[80vh] pt-24 px-4 max-w-5xl mx-auto pb-24">
      <AosText
        as="h2"
        className="text-3xl sm:text-4xl font-bold mb-3 gradient-text flex items-center gap-3"
      >
        <Briefcase className="w-7 h-7 sm:w-8 sm:h-8" />
        Professional Experience
      </AosText>

      <AosText
        as="p"
        delay={80}
        className="text-gray-400 mb-12 max-w-2xl text-base sm:text-lg"
      >
        Career path from internship to full-time — a clear timeline of roles
        and impact
      </AosText>

      <div className="relative">
        <div
          className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-px bg-gradient-to-b from-white via-white/40 to-white/10"
          aria-hidden="true"
        />

        <div className="space-y-0">
          {experiences.map((exp, index) => (
            <StaggerItem key={exp.id} variant="up" index={index}>
              <article className="relative grid grid-cols-[24px_1fr] sm:grid-cols-[32px_1fr] gap-4 sm:gap-8 pb-10 last:pb-0">
                <div className="relative z-10 flex justify-center pt-1.5">
                  <span
                    className={`relative flex h-3 w-3 sm:h-4 sm:w-4 items-center justify-center rounded-full border-2 ${
                      index === 0
                        ? "border-white bg-white shadow-[0_0_16px_rgba(255,255,255,0.45)]"
                        : "border-white/60 bg-black"
                    }`}
                  >
                    {index === 0 && (
                      <span className="absolute inset-0 rounded-full bg-white/30 animate-ping" />
                    )}
                  </span>
                </div>

                <div className="min-w-0 pb-2">
                  <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                    <div>
                      <AosText
                        as="p"
                        delay={40}
                        className="mb-1 text-xs font-medium uppercase tracking-[0.14em] text-gray-500"
                      >
                        {exp.period}
                      </AosText>
                      <AosText
                        as="h3"
                        delay={80}
                        className="text-xl sm:text-2xl font-bold text-white leading-tight"
                      >
                        {exp.title}
                      </AosText>
                      <AosText
                        as="p"
                        delay={120}
                        className="mt-1 text-gray-400 text-sm sm:text-base"
                      >
                        {exp.company}
                        <span className="mx-2 text-gray-600">·</span>
                        {exp.type}
                      </AosText>
                    </div>

                    <AosText
                      as="div"
                      delay={140}
                      className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-gray-400 sm:mt-1"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      {exp.location}
                    </AosText>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:p-5 backdrop-blur-sm">
                    <ul className="space-y-3">
                      {exp.description.map((item, i) => (
                        <AosText
                          as="li"
                          key={item}
                          delay={160 + i * 50}
                          className="flex items-start gap-3 text-gray-300 text-sm sm:text-[15px] leading-relaxed"
                        >
                          <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-gray-500" />
                          <span>{item}</span>
                        </AosText>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
