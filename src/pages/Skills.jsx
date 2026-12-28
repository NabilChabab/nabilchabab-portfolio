import { ScrollAnimation } from "@/components/ScrollAnimation";
const skills = [
  ["Back end", ["PHP", "Laravel", "Java", "Spring Boot", "REST APIs"]],
  [
    "Front end",
    ["JavaScript", "TypeScript", "React", "Vue.js", "Angular", "Tailwind CSS"],
  ],
  [
    "Mobile",
    ["React Native", "Expo", "Flutter", "Dart", "Kotlin", "Jetpack Compose"],
  ],
  ["Databases", ["MySQL", "PostgreSQL", "Firebase"]],
  [
    "Cloud and CI/CD",
    [
      "AWS",
      "Laravel Vapor",
      "Laravel Cloud",
      "Vercel",
      "Docker",
      "GitHub Actions",
      "Jenkins",
    ],
  ],
  [
    "Tools",
    ["Git", "Linux", "Postman", "Figma", "Jira", "n8n", "Agile / Scrum"],
  ],
];

const Skills = () => (
  <div className="section">
    <ScrollAnimation as="h2" className="section-title">
      Ingredients
    </ScrollAnimation>
    <ScrollAnimation as="p" delay={100} className="section-lead">
      The languages, frameworks and tools I work with.
    </ScrollAnimation>
    <dl className="border-t border-hairline">
      {skills.map(([category, items]) => (
        <ScrollAnimation
          key={category}
          className="grid gap-3 border-b border-hairline py-5 sm:grid-cols-[220px_1fr]"
        >
          <dt className="font-display text-2xl text-fg">{category}</dt>
          <dd>
            <ul className="flex flex-wrap gap-2">
              {items.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </dd>
        </ScrollAnimation>
      ))}
    </dl>
  </div>
);

export default Skills;
