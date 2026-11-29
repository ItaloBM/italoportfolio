import { useRef, useState } from "react";
import { m, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Workflow } from "lucide-react";
import { experience } from "../data/experience";
import { Section } from "./ui/Section";
import { easeOutExpo } from "../lib/motion";

export function ExperienceSection() {
  const listRef = useRef<HTMLOListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  // Quantos marcos a linha já alcançou (cada ponto acende quando a linha chega nele)
  const [reached, setReached] = useState(0);

  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useMotionValueEvent(progress, "change", (value) => {
    const list = listRef.current;
    if (!list) return;
    const height = list.offsetHeight;
    const lineY = value * height;
    const count = itemRefs.current.filter((el) => el && el.offsetTop + 14 <= lineY + 1).length;
    setReached((prev) => (prev === count ? prev : count));
  });

  return (
    <Section id="experiencia" title="Experiência" className="border-t border-line">
      <ol ref={listRef} className="relative ml-1.5 space-y-14 sm:ml-2">
        <span aria-hidden className="absolute top-2 bottom-2 left-0 w-px bg-line" />
        <m.span
          aria-hidden
          style={{ scaleY: progress }}
          className="absolute top-2 bottom-2 left-0 w-px origin-top bg-accent"
        />

        {experience.map((job, index) => {
          const isReached = index < reached;
          return (
            <li
              key={job.company}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              className="relative pl-8 sm:pl-12"
            >
              <span
                aria-hidden
                className={`absolute top-2.5 -left-[5px] size-[11px] rounded-full border-2 transition-colors duration-500 motion-reduce:transition-none ${
                  isReached ? "border-accent bg-accent" : "border-line-strong bg-ink-950"
                }`}
              />

              <div className="flex flex-col gap-x-6 gap-y-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-[1.75rem] leading-tight font-bold tracking-[-0.02em] text-fg">
                  {job.url ? (
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 hover:text-accent"
                    >
                      {job.company}
                      <ArrowUpRight
                        size={20}
                        aria-hidden
                        className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                      />
                      <span className="sr-only">(abre em nova aba)</span>
                    </a>
                  ) : (
                    job.company
                  )}
                </h3>
                {job.period && (
                  <p className="font-mono text-[0.85rem] tracking-[0.02em] text-subtle tabular">{job.period}</p>
                )}
              </div>
              <p className="mt-1.5 text-[1.125rem] font-medium text-accent">{job.role}</p>

              {job.steps && (
                <p className="mt-4 flex flex-wrap items-center gap-2 text-[0.95rem] text-muted">
                  {job.steps.map((step, i) => (
                    <span key={step.title} className="inline-flex items-center gap-2">
                      {i > 0 && <ArrowRight size={15} aria-label="depois" className="text-subtle" />}
                      <span className="rounded-md border border-line bg-ink-900 px-2.5 py-1">
                        {step.title}
                        {step.period && (
                          <span className="ml-2 font-mono text-[0.8rem] text-subtle tabular">{step.period}</span>
                        )}
                      </span>
                    </span>
                  ))}
                </p>
              )}

              {/* As tarefas estão sempre visíveis; ao entrar na tela, assentam uma a uma */}
              <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {job.tasks.map((task, i) => {
                  const cut = task.indexOf(": ");
                  const label = cut > 0 ? task.slice(0, cut) : null;
                  const text = cut > 0 ? task.slice(cut + 2) : task;
                  return (
                    <m.li
                      key={task}
                      initial={{ x: -10 }}
                      whileInView={{ x: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.6, ease: easeOutExpo, delay: i * 0.06 }}
                      className="flex gap-3 text-[1.0625rem] leading-relaxed text-muted"
                    >
                      <Check size={18} aria-hidden className="mt-1 shrink-0 text-accent" />
                      <span>
                        {label && <span className="block font-semibold text-fg">{label}</span>}
                        {text.charAt(0).toUpperCase() + text.slice(1)}
                      </span>
                    </m.li>
                  );
                })}
              </ul>

              {job.highlight && (
                <div className="mt-8 flex max-w-2xl gap-4 rounded-xl border border-accent/35 bg-accent/[0.07] p-5 sm:p-6">
                  <Workflow size={24} aria-hidden className="mt-0.5 shrink-0 text-accent" />
                  <div>
                    <p className="font-display text-[1.25rem] font-bold text-fg">{job.highlight.title}</p>
                    <p className="mt-1.5 text-[1.0625rem] leading-relaxed text-muted">{job.highlight.text}</p>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
