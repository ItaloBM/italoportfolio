import { m, type Variants } from "framer-motion";
import { Download, MapPin, MessageSquare } from "lucide-react";
import { profile, specSheet, whatsappHref } from "../data/profile";
import { ButtonLink } from "./ui/ButtonLink";
import { WhatsappIcon } from "./icons/BrandIcons";

const ease = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

export function Hero() {
  const whatsapp = whatsappHref();

  return (
    <section id="inicio" aria-labelledby="inicio-title" className="relative overflow-hidden pt-28 pb-6 sm:pt-36 sm:pb-10">
      <div className="container-page relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <m.div variants={container} initial="hidden" animate="show" className="lg:col-span-7">
          <m.p
            variants={item}
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-ink-900 py-1.5 pr-4 pl-3 text-[0.9rem] font-medium text-muted"
          >
            <span className="relative flex size-2.5" aria-hidden>
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
            </span>
            <span className="text-fg">{profile.availability}</span>
            <span aria-hidden className="text-line-strong">·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin size={14} aria-hidden />
              {profile.location}
            </span>
          </m.p>

          <m.h1
            id="inicio-title"
            variants={item}
            className="mt-7 text-[clamp(2.75rem,9.5vw,5.75rem)] leading-[0.95] font-extrabold tracking-[-0.035em] text-fg"
          >
            {profile.name}
          </m.h1>

          <m.p variants={item} className="mt-5 font-display text-[clamp(1.375rem,3.4vw,1.875rem)] leading-tight font-semibold text-accent">
            {profile.role}
          </m.p>

          <m.p variants={item} className="mt-5 max-w-[34rem] text-[1.125rem] leading-relaxed text-muted sm:text-[1.1875rem]">
            {profile.lead}
          </m.p>

          <m.div variants={item} className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {whatsapp ? (
              <ButtonLink href={whatsapp} external icon={<WhatsappIcon size={18} />}>
                Chamar no WhatsApp
              </ButtonLink>
            ) : (
              <ButtonLink href="#contato" icon={<MessageSquare size={18} aria-hidden />}>
                Falar comigo
              </ButtonLink>
            )}
            {profile.cvUrl ? (
              <ButtonLink href={profile.cvUrl} download variant="secondary" icon={<Download size={18} aria-hidden />}>
                Baixar currículo
              </ButtonLink>
            ) : (
              <ButtonLink href="#experiencia" variant="secondary">
                Ver experiência
              </ButtonLink>
            )}
          </m.div>
        </m.div>

        <m.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.25 }}
          className="relative mx-auto w-full max-w-[26rem] lg:col-span-5 lg:max-w-none"
        >
          <div className="overflow-hidden rounded-2xl border border-line bg-ink-900">
            <img
              src={profile.photo.src}
              alt={profile.photo.alt}
              width={720}
              height={721}
              fetchPriority="high"
              className="aspect-[4/3.4] w-full object-cover object-[50%_25%] sm:aspect-[4/4.4]"
            />
          </div>

          <dl className="relative -mt-20 mr-4 ml-4 rounded-xl border border-line-strong bg-ink-900/95 p-5 shadow-[0_24px_48px_-20px_rgba(0,0,0,0.7)] sm:mr-8 sm:ml-8 lg:-ml-10 lg:mr-10">
            {specSheet.map((row, i) => (
              <div
                key={row.label}
                className={`grid grid-cols-[6.25rem_1fr] gap-3 py-2.5 ${i > 0 ? "border-t border-line" : ""}`}
              >
                <dt className="text-[0.875rem] leading-6 font-medium text-subtle">{row.label}</dt>
                <dd className={`text-[0.95rem] leading-6 text-balance ${row.label === "Status" ? "font-semibold text-accent" : "text-fg"}`}>
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </m.div>
      </div>
    </section>
  );
}
