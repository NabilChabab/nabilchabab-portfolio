import { ArrowUpRight, Github, Play, Smartphone } from "lucide-react";

const icons = {
  appstore: Smartphone,
  play: Play,
  live: ArrowUpRight,
  code: Github,
};

const ProjectLinks = ({ links, name }) => (
  <div className="flex flex-wrap gap-3">
    {links.map(({ kind, label, href }, i) => {
      const Icon = icons[kind];
      return (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name}: ${label} (new tab)`}
          className={`btn ${i === 0 ? "btn-primary" : "btn-ghost"}`}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
          {label}
        </a>
      );
    })}
  </div>
);

export default ProjectLinks;
