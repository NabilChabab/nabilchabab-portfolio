import { ScrollAnimation } from "@/components/ScrollAnimation";
import { projects } from "@/config/projects";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const bySize = (size) => projects.filter((p) => p.size === size);

const ProjectCard = ({ project, big }) => (
  <Link to={`/projects/${project.slug}`} className="project-card group">
    <div className="overflow-hidden">
      <img
        src={project.small}
        srcSet={`${project.small} 800w, ${project.cover} 1600w`}
        sizes={
          big
            ? "(min-width: 768px) 50vw, 100vw"
            : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 78vw"
        }
        alt=""
        width={1600}
        height={1000}
        loading="lazy"
        decoding="async"
        className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </div>
    <div className={big ? "p-5 sm:p-7" : "p-5"}>
      <p className="text-sm text-accent">{project.status}</p>
      <h3
        className={`font-display mt-1 text-fg ${big ? "text-4xl sm:text-5xl" : "text-3xl"}`}
      >
        {project.name}
      </h3>
      <p className="mt-2 text-muted-soft">{project.tagline}</p>
      <p className="mt-4 text-sm text-muted">
        {project.stack.slice(0, big ? 4 : 3).join(", ")}
      </p>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-fg group-hover:text-accent">
        See the project
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </span>
    </div>
  </Link>
);

const Projects = () => (
  <div className="section">
    <ScrollAnimation as="h2" className="section-title">
      What I&apos;ve served
    </ScrollAnimation>
    <ScrollAnimation as="p" delay={100} className="section-lead">
      Mobile apps, web platforms and APIs. Open one to see the problem, my part
      and what was difficult.
    </ScrollAnimation>

    <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
      {bySize("main").map((project, index) => (
        <ScrollAnimation key={project.slug} from={index % 2 ? "right" : "left"}>
          <ProjectCard project={project} big />
        </ScrollAnimation>
      ))}
    </div>

    {/* On a phone this row swipes sideways, so the page stays short */}
    <div className="swipe-row mt-6 lg:mt-8">
      {bySize("side").map((project, index) => (
        <ScrollAnimation key={project.slug} delay={index * 120} withParent>
          <ProjectCard project={project} />
        </ScrollAnimation>
      ))}
    </div>

    <ul className="mt-10 border-t border-hairline">
      {bySize("small").map((project) => (
        <ScrollAnimation
          as="li"
          key={project.slug}
          className="border-b border-hairline"
        >
          <Link
            to={`/projects/${project.slug}`}
            className="group flex flex-wrap items-baseline gap-x-6 gap-y-1 py-5"
          >
            <span className="font-display w-36 text-2xl text-fg group-hover:text-accent">
              {project.name}
            </span>
            <span className="flex-1 basis-64 text-muted-soft">
              {project.tagline}
            </span>
            <span className="text-sm text-muted">
              {project.stack.slice(0, 2).join(", ")}
            </span>
          </Link>
        </ScrollAnimation>
      ))}
    </ul>
  </div>
);

export default Projects;
