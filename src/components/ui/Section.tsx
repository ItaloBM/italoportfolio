import type { ReactNode } from "react";
import { m } from "framer-motion";
import { settle } from "../../lib/motion";

type Props = {
  id: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
  /** Título numa coluna à esquerda e conteúdo à direita (telas grandes). */
  split?: boolean;
};

export function Section({ id, title, intro, children, className = "", split = false }: Props) {
  const heading = (
    <m.div {...settle(0, 16)} className={split ? "lg:col-span-4" : "mb-10 max-w-2xl sm:mb-14"}>
      <h2
        id={`${id}-title`}
        className="text-[2.25rem] leading-[1.05] font-extrabold tracking-[-0.03em] text-fg sm:text-[3rem]"
      >
        {title}
      </h2>
      {intro && <p className="mt-4 text-lg text-muted">{intro}</p>}
    </m.div>
  );

  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-20 py-20 sm:py-28 ${className}`}>
      <div className="container-page">
        {split ? (
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            {heading}
            <div className="lg:col-span-8">{children}</div>
          </div>
        ) : (
          <>
            {heading}
            {children}
          </>
        )}
      </div>
    </section>
  );
}
