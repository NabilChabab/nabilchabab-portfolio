import { AosText, StaggerItem } from "@/components/ScrollAnimation";
import { Award, Globe, Sparkles } from "lucide-react";

const languages = [
  {
    id: 1,
    title: "Arabic",
    level: "Native",
    description: "Mother tongue — fluent spoken and written.",
  },
  {
    id: 2,
    title: "French",
    level: "B1",
    description: "Professional working proficiency for collaboration and docs.",
  },
  {
    id: 3,
    title: "English",
    level: "B1",
    description: "Comfortable with technical documentation and teamwork.",
  },
];

const softSkills = [
  "Team spirit",
  "Adaptability",
  "Problem solving",
  "Critical thinking",
  "Time management",
  "Continuous learning",
  "Autonomy",
  "Stress management",
];

const Certificates = () => {
  return (
    <div className="min-h-[80vh] pt-24 px-4 max-w-6xl mx-auto pb-24">
      <AosText as="div" className="flex items-center gap-3 mb-12">
        <Award className="w-8 h-8" />
        <h2 className="text-4xl font-bold gradient-text">
          Languages & Soft Skills
        </h2>
      </AosText>

      <AosText
        as="h3"
        delay={80}
        className="text-2xl font-semibold mb-6 gradient-text flex items-center gap-2"
      >
        <Globe className="w-6 h-6" />
        Languages
      </AosText>

      <div className="grid md:grid-cols-3 gap-6 mb-16">
        {languages.map((lang, index) => (
          <StaggerItem key={lang.id} index={index}>
            <div className="bg-panel p-6 rounded-lg backdrop-blur-sm hover:bg-panel-hover transition-all border border-hairline-soft h-full">
              <AosText as="h3" delay={40} className="text-xl font-semibold mb-2">
                {lang.title}
              </AosText>
              <AosText
                as="span"
                delay={80}
                animation="zoom-in"
                className="inline-block px-3 py-1 text-sm bg-ghost rounded-full mb-3"
              >
                {lang.level}
              </AosText>
              <AosText as="p" delay={120} className="text-muted-soft text-sm">
                {lang.description}
              </AosText>
            </div>
          </StaggerItem>
        ))}
      </div>

      <AosText
        as="h3"
        className="text-2xl font-semibold mb-6 gradient-text flex items-center gap-2"
      >
        <Sparkles className="w-6 h-6" />
        Soft Skills
      </AosText>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {softSkills.map((skill, index) => (
          <StaggerItem key={skill} index={index} variant="scale">
            <div className="bg-surface-3 p-4 rounded-xl backdrop-blur-sm text-center text-muted-soft hover:bg-ghost transition-colors border border-hairline-soft">
              {skill}
            </div>
          </StaggerItem>
        ))}
      </div>
    </div>
  );
};

export default Certificates;
