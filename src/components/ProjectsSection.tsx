import { m } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects, otherProjects, type Project } from "../data/projects";
import { GithubIcon } from "./icons/BrandIcons";
import { Section } from "./ui/Section";
import { settle } from "../lib/motion";

function Tags({ tags, note }: { tags: string[]; note?: string }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Temas e tecnologias">
      {tags.map((tag) => (
        <li key={tag} className="rounded-md border border-line px-2.5 py-1 text-[0.85rem] font-medium text-muted">
          {tag}
        </li>
      ))}
      {note && <li className="rounded-md bg-ink-800 px-2.5 py-1 text-[0.85rem] font-medium text-fg">{note}</li>}
    </ul>
  );
}

function ExternalLink({ href, label, hiddenLabel }: { href: string; label: string; hiddenLabel: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group/link inline-flex min-h-11 items-center gap-1.5 font-semibold text-accent hover:text-accent-strong"
    >
      {label}
      <ArrowUpRight
        size={18}
        aria-hidden
        className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover/link:translate-0"
      />
      <span className="sr-only"> {hiddenLabel} (abre em nova aba)</span>
    </a>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const links = project.links ?? (project.url ? [{ label: "Ver site", url: project.url }] : []);
  const repos = project.repos ?? (project.repo ? [{ label: "Código", url: project.repo }] : []);
  if (links.length === 0 && repos.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-1">
      {links.map((link) => (
        <ExternalLink key={link.url} href={link.url} label={link.label} hiddenLabel={`de ${project.title}`} />
      ))}
      {repos.map((repo) => (
        <a
          key={repo.url}
          href={repo.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 font-semibold text-fg hover:text-accent"
        >
          <GithubIcon size={17} />
          {repo.label}
          <span className="sr-only">: código de {project.title} no GitHub (abre em nova aba)</span>
        </a>
      ))}
    </div>
  );
}

function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1;
  return (
    <m.article {...settle(0, 32)} className="group grid items-center gap-7 lg:grid-cols-12 lg:gap-12">
      {project.image && (
        <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
          <div className="overflow-hidden rounded-xl border border-line bg-ink-900 transition-colors duration-300 group-hover:border-accent/50">
            <img
              src={project.image.src}
              alt={project.image.alt}
              width={1200}
              height={635}
              loading="lazy"
              decoding="async"
              className="aspect-[1200/635] w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>
        </div>
      )}
      <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <h3 className="text-[1.875rem] leading-tight font-bold tracking-[-0.02em] text-fg">{project.title}</h3>
        {project.role && <p className="mt-2 font-medium text-accent">{project.role}</p>}
        <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted">{project.description}</p>
        <div className="mt-5">
          <Tags tags={project.tags} note={project.note} />
        </div>
        <div className="mt-4">
          <ProjectLinks project={project} />
        </div>
      </div>
    </m.article>
  );
}

export function ProjectsSection() {
  return (
    <Section id="projetos" title="Projetos" className="border-t border-line">
      <div className="space-y-20 sm:space-y-28">
        {featuredProjects.map((project, i) => (
          <FeaturedProject key={project.title} project={project} index={i} />
        ))}
      </div>

      {otherProjects.length > 0 && (
        <div className="mt-24">
          <h3 className="text-[1.5rem] font-bold tracking-[-0.02em] text-fg">Também desenvolvi</h3>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {otherProjects.map((project) => (
              <li key={project.title} className="grid gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-8">
                <p className="font-display text-[1.25rem] font-semibold text-fg md:col-span-3">{project.title}</p>
                <div className="md:col-span-6">
                  <p className="leading-relaxed text-muted">{project.description}</p>
                  <div className="mt-3">
                    <Tags tags={project.tags} note={project.note} />
                  </div>
                </div>
                <div className="md:col-span-3 md:justify-self-end">
                  <ProjectLinks project={project} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
}
