import cvPdf from "@/assets/files/cv_pdf/Nabil_CHABAB_Dev_CV-1.pdf";
import profileImg from "@/assets/me.jpeg";
import { AosText, ScrollAnimation } from "@/components/ScrollAnimation";
import { Briefcase, Code2, Globe, GraduationCap } from "lucide-react";
import { scrollToSection } from "@/utils/scroll";

const achievements = [
  {
    icon: <Code2 className="w-6 h-6" />,
    title: "58+ Projects",
    description: "Web & mobile apps delivered end-to-end",
  },
  {
    icon: <Briefcase className="w-6 h-6" />,
    title: "Software Developer",
    description: "Building ERP systems at Inventiv-IT since May 2024",
  },
  {
    icon: <GraduationCap className="w-6 h-6" />,
    title: "YouCode · UM6P",
    description: "Web & Mobile Developer training program",
  },
];

const interests = [
  "Web Development",
  "Mobile Apps",
  "UI/UX Design",
  "CI/CD & DevOps",
  "Automation",
  "Teaching & Mentoring",
];

const quickFacts = [
  "Based in Morocco",
  "Software Developer — Web & Mobile",
  "YouCode · UM6P (2023 – 2025)",
];

const About = () => {
  return (
    <div className="min-h-[80vh] pt-24 px-4 max-w-4xl mx-auto pb-24">
      <div className="flex flex-col items-center text-center">
        <AosText
          as="div"
          animation="zoom-in"
          delay={0}
          className="mb-8 relative"
        >
          <div className="absolute inset-0 rounded-full bg-ghost blur-2xl scale-110" />
          <div className="relative h-44 w-44 sm:h-56 sm:w-56 overflow-hidden rounded-full border-2 border-hairline-stronger shadow-[0_0_40px_rgba(255,255,255,0.08)]">
            <img
              src={profileImg}
              alt="Nabil Chabab"
              width={224}
              height={224}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </AosText>

        <AosText
          as="h2"
          delay={80}
          className="text-4xl font-bold mb-6 gradient-text"
        >
          About Me
        </AosText>

        <div className="space-y-4 max-w-2xl text-muted-soft leading-relaxed text-base sm:text-lg">
          <AosText as="p" delay={140}>
            Hi! I&apos;m Nabil Chabab, a Software Developer focused on web and
            mobile products. I build applications end-to-end — from APIs and
            admin dashboards to native and cross-platform mobile apps.
          </AosText>
          <AosText as="p" delay={200}>
            At Inventiv-IT I contribute to an ERP platform deployed on Amazon
            EC2 with Laravel Vapor and Rollbar, automated tests via Robot
            Framework, and CI/CD through GitHub Actions. I also train
            learners in web and mobile development as a freelance instructor.
          </AosText>
          <AosText as="p" delay={260}>
            I care about clean architecture, code reviews, and shipping
            features that replace costly third-party tools with maintainable
            in-house solutions.
          </AosText>
        </div>

        <div className="pt-8 w-full max-w-xl">
          <AosText
            as="h3"
            delay={300}
            className="text-xl font-semibold mb-4 gradient-text"
          >
            Quick Facts
          </AosText>
          <ul className="flex flex-col items-center gap-3">
            {quickFacts.map((fact, i) => (
              <AosText
                as="li"
                key={fact}
                delay={340 + i * 60}
                className="flex items-center justify-center gap-2 text-muted-soft"
              >
                <span className="w-1.5 h-1.5 bg-dot rounded-full shrink-0" />
                <span>{fact}</span>
              </AosText>
            ))}
          </ul>
        </div>

        <AosText
          as="div"
          delay={520}
          className="flex flex-wrap justify-center gap-4 mt-8"
        >
          <a
            href={cvPdf}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-cta text-cta rounded-full font-medium hover:bg-cta-hover transition-colors"
          >
            Download CV
          </a>
          <button
            type="button"
            onClick={() => scrollToSection("skills")}
            className="px-6 py-3 bg-ghost text-fg rounded-full font-medium hover:bg-ghost-hover transition-colors"
          >
            My Skills
          </button>
        </AosText>
      </div>

      <div className="mt-16 text-center">
        <AosText
          as="h3"
          className="text-2xl font-semibold mb-8 gradient-text"
        >
          Achievements
        </AosText>
        <div className="grid md:grid-cols-3 gap-6">
          {achievements.map((achievement, i) => (
            <ScrollAnimation key={achievement.title} delay={80 + i * 80} variant="scale">
              <div className="bg-surface-3 p-6 rounded-xl backdrop-blur-sm border border-hairline-soft flex flex-col items-center text-center">
                <div className="text-fg mb-4">{achievement.icon}</div>
                <AosText
                  as="h4"
                  delay={120 + i * 80}
                  className="text-xl font-semibold mb-2 text-fg"
                >
                  {achievement.title}
                </AosText>
                <AosText
                  as="p"
                  delay={160 + i * 80}
                  className="text-muted"
                >
                  {achievement.description}
                </AosText>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>

      <div className="mt-16 text-center">
        <AosText
          as="h3"
          className="text-2xl font-semibold mb-8 gradient-text"
        >
          Areas of Interest
        </AosText>
        <div className="flex flex-wrap justify-center gap-3">
          {interests.map((interest, i) => (
            <AosText
              as="div"
              key={interest}
              delay={i * 50}
              animation="zoom-in"
              className="bg-surface-3 px-4 py-3 rounded-full backdrop-blur-sm border border-hairline-soft flex items-center gap-2"
            >
              <Globe className="w-4 h-4 text-muted" />
              <span className="text-muted-soft text-sm">{interest}</span>
            </AosText>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
