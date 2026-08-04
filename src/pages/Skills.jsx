import { AosText, StaggerItem } from "@/components/ScrollAnimation";
import {
  Code2,
  Layout,
  Server,
  Database,
  Cloud,
  Terminal,
  Wrench,
  Users,
  Brain,
  MessageSquare,
  GitBranch,
  Smartphone,
  Workflow,
  Figma,
  RefreshCw,
} from "lucide-react";
import {
  JavaScriptLogo,
  ReactLogo,
  NodeLogo,
  VSCodeLogo,
  GitLogo,
  TailwindLogo,
  PythonLogo,
  AWSLogo,
  PostmanLogo,
  BashLogo,
  WindowsLogo,
  UbuntuLogo,
  LinuxLogo,
  VercelLogo,
} from "@/components/TechLogos";

const skills = [
  {
    category: "Languages",
    icon: <Code2 className="w-5 h-5" />,
    items: [
      { name: "PHP", icon: <Server className="w-3.5 h-3.5" /> },
      { name: "JavaScript", icon: <JavaScriptLogo /> },
      { name: "Java", icon: <Code2 className="w-3.5 h-3.5" /> },
      { name: "Dart", icon: <Smartphone className="w-3.5 h-3.5" /> },
      { name: "Python", icon: <PythonLogo /> },
      { name: "C", icon: <Terminal className="w-3.5 h-3.5" /> },
    ],
  },
  {
    category: "Front-End",
    icon: <Layout className="w-5 h-5" />,
    items: [
      { name: "React", icon: <ReactLogo /> },
      { name: "Vue.js", icon: <ReactLogo /> },
      { name: "Angular", icon: <Code2 className="w-3.5 h-3.5" /> },
      { name: "Tailwind", icon: <TailwindLogo /> },
      { name: "Figma", icon: <Figma className="w-3.5 h-3.5" /> },
    ],
  },
  {
    category: "Back-End",
    icon: <Server className="w-5 h-5" />,
    items: [
      { name: "Laravel", icon: <Server className="w-3.5 h-3.5" /> },
      { name: "Spring Boot", icon: <NodeLogo /> },
      { name: "REST APIs", icon: <Cloud className="w-3.5 h-3.5" /> },
    ],
  },
  {
    category: "Mobile",
    icon: <Smartphone className="w-5 h-5" />,
    items: [
      { name: "React Native", icon: <ReactLogo /> },
      { name: "Flutter", icon: <Smartphone className="w-3.5 h-3.5" /> },
      { name: "Kotlin", icon: <Code2 className="w-3.5 h-3.5" /> },
      { name: "Jetpack Compose", icon: <Layout className="w-3.5 h-3.5" /> },
    ],
  },
  {
    category: "Databases",
    icon: <Database className="w-5 h-5" />,
    items: [
      { name: "MySQL", icon: <Database className="w-3.5 h-3.5" /> },
      { name: "PostgreSQL", icon: <Database className="w-3.5 h-3.5" /> },
      { name: "Firebase", icon: <Cloud className="w-3.5 h-3.5" /> },
    ],
  },
  {
    category: "Cloud & Deploy",
    icon: <Cloud className="w-5 h-5" />,
    items: [
      { name: "AWS Amplify", icon: <AWSLogo /> },
      { name: "Laravel Vapor", icon: <Cloud className="w-3.5 h-3.5" /> },
      { name: "Laravel Cloud", icon: <Cloud className="w-3.5 h-3.5" /> },
      { name: "Vercel", icon: <VercelLogo /> },
      { name: "AWS / EC2", icon: <AWSLogo /> },
    ],
  },
  {
    category: "DevOps & Tools",
    icon: <GitBranch className="w-5 h-5" />,
    items: [
      { name: "Docker", icon: <Cloud className="w-3.5 h-3.5" /> },
      { name: "GitHub Actions", icon: <GitLogo /> },
      { name: "Jenkins", icon: <Wrench className="w-3.5 h-3.5" /> },
      { name: "Git", icon: <GitLogo /> },
      { name: "Postman", icon: <PostmanLogo /> },
      { name: "VS Code", icon: <VSCodeLogo /> },
      { name: "Jira", icon: <Wrench className="w-3.5 h-3.5" /> },
    ],
  },
  {
    category: "Automation",
    icon: <Workflow className="w-5 h-5" />,
    items: [
      { name: "n8n", icon: <Workflow className="w-3.5 h-3.5" /> },
      { name: "Open Claw", icon: <RefreshCw className="w-3.5 h-3.5" /> },
    ],
  },
  {
    category: "Methods",
    icon: <Brain className="w-5 h-5" />,
    items: [
      { name: "Agile", icon: <Users className="w-3.5 h-3.5" /> },
      { name: "Scrum", icon: <RefreshCw className="w-3.5 h-3.5" /> },
      { name: "Teamwork", icon: <Users className="w-3.5 h-3.5" /> },
      { name: "Problem Solving", icon: <Brain className="w-3.5 h-3.5" /> },
      { name: "Communication", icon: <MessageSquare className="w-3.5 h-3.5" /> },
    ],
  },
  {
    category: "Systems",
    icon: <Terminal className="w-5 h-5" />,
    items: [
      { name: "Linux", icon: <LinuxLogo /> },
      { name: "Ubuntu", icon: <UbuntuLogo /> },
      { name: "Windows", icon: <WindowsLogo /> },
      { name: "Bash", icon: <BashLogo /> },
    ],
  },
];

const Skills = () => {
  return (
    <div className="min-h-[80vh] pt-24 px-4 max-w-5xl mx-auto pb-24">
      <AosText as="h2" className="text-4xl font-bold mb-3 gradient-text">
        Technical Skills
      </AosText>

      <AosText
        as="p"
        delay={80}
        className="text-gray-400 mb-10 max-w-2xl text-base sm:text-lg"
      >
        Languages, frameworks, and tools I use to build web and mobile
        products
      </AosText>

      <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm overflow-hidden">
        {skills.map((skillGroup, index) => (
          <StaggerItem key={skillGroup.category} index={index} variant="fade">
            <div
              className={`grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-4 sm:gap-8 px-5 sm:px-8 py-5 sm:py-6 ${
                index !== skills.length - 1 ? "border-b border-white/10" : ""
              }`}
            >
              <div className="flex items-center gap-3 sm:items-start sm:pt-1">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white">
                  {skillGroup.icon}
                </span>
                <div>
                  <AosText
                    as="h3"
                    delay={40}
                    className="text-sm font-semibold tracking-wide text-white uppercase sm:normal-case sm:text-base sm:tracking-normal"
                  >
                    {skillGroup.category}
                  </AosText>
                  <AosText
                    as="p"
                    delay={80}
                    className="hidden sm:block text-xs text-gray-500 mt-0.5"
                  >
                    {skillGroup.items.length} skills
                  </AosText>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 content-start">
                {skillGroup.items.map((skill, i) => (
                  <AosText
                    as="span"
                    key={skill.name}
                    delay={60 + i * 40}
                    animation="zoom-in"
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 text-sm text-gray-300 transition-colors hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                  >
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center text-gray-400 [&>svg]:h-3.5 [&>svg]:w-3.5">
                      {skill.icon}
                    </span>
                    {skill.name}
                  </AosText>
                ))}
              </div>
            </div>
          </StaggerItem>
        ))}
      </div>
    </div>
  );
};

export default Skills;
