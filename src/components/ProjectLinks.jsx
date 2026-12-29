import { AppleIcon, GooglePlayIcon } from "@/components/StoreIcons";
import { ArrowUpRight, Github } from "lucide-react";

const icons = {
  appstore: AppleIcon,
  play: GooglePlayIcon,
  live: ArrowUpRight,
  code: Github,
};

const ProjectLinks = ({ links, name }) => (
  <div className="btn-row">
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
          <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
          {label}
        </a>
      );
    })}
  </div>
);

export default ProjectLinks;
