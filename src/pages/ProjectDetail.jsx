import CustomSections from "@/components/CustomSections";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import ProjectLinks from "@/components/ProjectLinks";
import { findProject, projects } from "@/config/projects";
import NotFound from "@/pages/NotFound";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Link, useParams } from "react-router-dom";

const Block = ({ title, children }) => (
  <ScrollAnimation as="section" className="mt-12">
    <h2 className="font-display text-3xl text-fg">{title}</h2>
    <div className="mt-3 text-lg leading-relaxed text-muted-soft">
      {children}
    </div>
  </ScrollAnimation>
);

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = findProject(slug);
  if (!project) return <NotFound />;

  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const wide = project.gallery.filter((g) => g.wide);
  const phones = project.gallery.filter((g) => !g.wide);

  return (
    <article className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6">
      <Link
        to="/#projects"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        All projects
      </Link>

      <ScrollAnimation as="header" className="mt-6 max-w-3xl">
        <p className="text-accent">{project.status}</p>
        <h1 className="font-display text-6xl text-fg sm:text-8xl">
          {project.name}
        </h1>
        <p className="mb-7 mt-4 text-xl text-muted-soft">{project.tagline}</p>
        <ProjectLinks links={project.links} name={project.name} />
      </ScrollAnimation>

      <img
        src={project.cover}
        alt={`${project.name} cover`}
        width={1600}
        height={1000}
        className="mt-10 aspect-[16/10] w-full rounded-2xl object-cover"
      />

      <div className="grid gap-x-16 lg:grid-cols-[1fr_280px]">
        <div className="max-w-2xl">
          <Block title="The problem">
            <p>{project.problem}</p>
          </Block>
          <Block title="My part">
            <p>{project.role}</p>
          </Block>
          <Block title="What it does">
            <ul className="space-y-3">
              {project.features.map((feature) => (
                <li key={feature} className="flex gap-3">
                  <Check
                    className="mt-1.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </Block>
          <Block title="The spicy part">
            <p>{project.challenge}</p>
          </Block>
        </div>

        <ScrollAnimation as="aside" from="right" className="mt-12 lg:pt-1">
          <h2 className="font-display text-3xl text-fg">Ingredients</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted">{project.type}</p>
          {project.note && (
            <p className="mt-2 text-sm text-muted">{project.note}</p>
          )}
        </ScrollAnimation>
      </div>

      {project.gallery.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-3xl text-fg">Screens</h2>
          <div className="mt-6 grid gap-6">
            {wide.map((image) => (
              <img
                key={image.src}
                src={image.src}
                alt={image.alt}
                width={1440}
                height={900}
                loading="lazy"
                className="w-full rounded-xl border border-hairline"
              />
            ))}
          </div>
          {phones.length > 0 && (
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
              {phones.map((image) => (
                <img
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  width={540}
                  height={1080}
                  loading="lazy"
                  className="aspect-[1/1.93] w-full rounded-xl border border-hairline object-cover object-top"
                />
              ))}
            </div>
          )}
        </section>
      )}

      <CustomSections place={`project:${project.slug}`} compact />

      <Link
        to={`/projects/${next.slug}`}
        className="group mt-20 flex items-end justify-between gap-6 border-t border-hairline pt-8"
      >
        <span>
          <span className="block text-sm text-muted">Next project</span>
          <span className="font-display block text-4xl text-fg group-hover:text-accent sm:text-5xl">
            {next.name}
          </span>
        </span>
        <ArrowRight
          className="mb-2 h-7 w-7 text-accent transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </Link>
    </article>
  );
};

export default ProjectDetail;
