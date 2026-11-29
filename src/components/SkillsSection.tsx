import { m } from "framer-motion";
import { Award, Code2, GraduationCap, Headset, Server, ShieldCheck } from "lucide-react";
import { courses, education, skillGroups, type SkillGroup } from "../data/skills";
import { Section } from "./ui/Section";
import { settle } from "../lib/motion";

const icons: Record<SkillGroup["icon"], typeof Headset> = {
  support: Headset,
  infra: Server,
  security: ShieldCheck,
  code: Code2,
};

const rowClass = "grid gap-4 py-7 md:grid-cols-12 md:gap-8 md:py-8";
const rowTitleClass = "flex items-center gap-3 md:col-span-4";
const rowTitleTextClass = "font-display text-[1.375rem] font-bold tracking-[-0.015em] text-fg";

/** Competências como uma ficha: grupo à esquerda, itens à direita. */
export function SkillsSection() {
  return (
    <Section id="competencias" title="Competências" className="border-t border-line">
      <dl className="divide-y divide-line border-y border-line">
        {skillGroups.map((group, i) => {
          const Icon = icons[group.icon];
          return (
            <m.div key={group.title} {...settle(i * 0.06, 14)} className={rowClass}>
              <dt className={rowTitleClass}>
                <Icon size={22} aria-hidden className="shrink-0 text-accent" />
                <span className={rowTitleTextClass}>{group.title}</span>
              </dt>
              <dd className="md:col-span-8">
                <ul className="flex flex-wrap gap-2.5">
                  {group.items.map((skill) => (
                    <li key={skill} className="rounded-lg bg-ink-800 px-3.5 py-2 text-[1rem] leading-snug text-balance text-fg">
                      {skill}
                    </li>
                  ))}
                </ul>
              </dd>
            </m.div>
          );
        })}
      </dl>

      <div className="divide-y divide-line border-b border-line">
        <div className={rowClass}>
          <h3 className={rowTitleClass}>
            <GraduationCap size={22} aria-hidden className="shrink-0 text-accent" />
            <span className={rowTitleTextClass}>Formação</span>
          </h3>
          <ul className="space-y-4 md:col-span-8">
            {education.map((ed) => (
              <li key={ed.course}>
                <p className="text-[1.0625rem] font-semibold text-fg">{ed.course}</p>
                <p className="mt-0.5 text-muted">
                  {ed.institution}
                  {ed.period && <span className="text-subtle"> · {ed.period}</span>}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className={rowClass}>
          <h3 className={rowTitleClass}>
            <Award size={22} aria-hidden className="shrink-0 text-accent" />
            <span className={rowTitleTextClass}>Cursos e certificações</span>
          </h3>
          <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2 md:col-span-8">
            {courses.map((course) => (
              <li key={course.title}>
                <p className="leading-snug font-semibold text-fg">{course.title}</p>
                <p className="mt-0.5 text-[0.95rem] text-muted">
                  {course.issuer} <span className="font-mono text-[0.8rem] text-subtle tabular">· {course.date}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
