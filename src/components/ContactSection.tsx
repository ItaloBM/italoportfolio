import { useState, type FormEvent, type ReactNode } from "react";
import { AlertCircle, ArrowUpRight, CheckCircle2, Download, LoaderCircle, Send } from "lucide-react";
import { profile, whatsappHref } from "../data/profile";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "./icons/BrandIcons";
import { Section } from "./ui/Section";

type Status = "idle" | "sending" | "sent" | "error";

const fieldClass =
  "mt-2 block w-full rounded-lg border border-field bg-ink-950 px-4 py-3 text-[1rem] text-fg placeholder:text-subtle transition-colors duration-200 hover:border-muted focus:border-accent focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-accent/30";

export function ContactSection() {
  const [status, setStatus] = useState<Status>("idle");
  const whatsapp = whatsappHref();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      const body = new URLSearchParams();
      data.forEach((value, key) => body.append(key, String(value)));
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!response.ok) throw new Error(String(response.status));
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const channels = [
    whatsapp && { href: whatsapp, label: "WhatsApp", detail: "Resposta mais rápida", icon: <WhatsappIcon size={20} /> },
    { href: profile.linkedin, label: "LinkedIn", detail: "italo-butinholi-mendes", icon: <LinkedinIcon size={20} /> },
    { href: profile.github, label: "GitHub", detail: "ItaloBM", icon: <GithubIcon size={20} /> },
  ].filter(Boolean) as { href: string; label: string; detail: string; icon: ReactNode }[];

  return (
    <Section
      id="contato"
      title="Vamos conversar?"
      intro="Se você tem uma vaga em suporte ou infraestrutura de TI, ou precisa de ajuda com tecnologia, me mande uma mensagem."
      className="border-t border-line"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <ul className="divide-y divide-line border-y border-line">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-16 items-center gap-4 py-4 text-fg"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-line bg-ink-900 text-fg transition-colors duration-200 group-hover:border-accent/60 group-hover:text-accent">
                    {c.icon}
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold">{c.label}</span>
                    <span className="block text-[0.95rem] text-muted">{c.detail}</span>
                  </span>
                  <ArrowUpRight size={20} aria-hidden className="text-subtle transition-colors group-hover:text-accent" />
                  <span className="sr-only">(abre em nova aba)</span>
                </a>
              </li>
            ))}
            {profile.cvUrl && (
              <li>
                <a href={profile.cvUrl} download className="group flex min-h-16 items-center gap-4 py-4 text-fg">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-line bg-ink-900 transition-colors duration-200 group-hover:border-accent/60 group-hover:text-accent">
                    <Download size={20} aria-hidden />
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold">Currículo</span>
                    <span className="block text-[0.95rem] text-muted">PDF para baixar</span>
                  </span>
                </a>
              </li>
            )}
          </ul>
        </div>

        <form
          name="contato"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={handleSubmit}
          className="rounded-2xl border border-line bg-ink-900 p-6 sm:p-8 lg:col-span-7"
          noValidate={false}
        >
          <input type="hidden" name="form-name" value="contato" />
          <p hidden>
            <label>
              Não preencha este campo: <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </p>

          <p className="mb-5 text-[0.95rem] text-muted">Todos os campos são obrigatórios.</p>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="nome" className="text-[0.95rem] font-semibold text-fg">
                Nome
              </label>
              <input id="nome" name="nome" type="text" required autoComplete="name" className={fieldClass} />
            </div>
            <div>
              <label htmlFor="email" className="text-[0.95rem] font-semibold text-fg">
                E-mail
              </label>
              <input id="email" name="email" type="email" required autoComplete="email" className={fieldClass} />
            </div>
          </div>
          <div className="mt-5">
            <label htmlFor="mensagem" className="text-[0.95rem] font-semibold text-fg">
              Mensagem
            </label>
            <textarea
              id="mensagem"
              name="mensagem"
              required
              rows={5}
              placeholder="Conte sobre a vaga ou o que você precisa"
              className={`${fieldClass} resize-y`}
            />
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg bg-accent px-6 py-3 font-semibold text-accent-ink transition-colors duration-200 hover:bg-accent-strong disabled:cursor-wait disabled:opacity-70"
            >
              {status === "sending" ? (
                <LoaderCircle size={18} aria-hidden className="animate-spin" />
              ) : (
                <Send size={18} aria-hidden />
              )}
              {status === "sending" ? "Enviando…" : "Enviar mensagem"}
            </button>

            <div aria-live="polite" className="text-[0.95rem]">
              {status === "sent" && (
                <p className="flex items-center gap-2 text-accent">
                  <CheckCircle2 size={18} aria-hidden />
                  Mensagem enviada. Respondo em breve!
                </p>
              )}
              {status === "error" && (
                <p className="flex items-start gap-2 text-danger">
                  <AlertCircle size={18} aria-hidden className="mt-0.5 shrink-0" />
                  <span>
                    Não consegui enviar agora. Tente de novo em instantes ou fale comigo pelo{" "}
                    <a
                      href={whatsapp ?? profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline"
                    >
                      {whatsapp ? "WhatsApp" : "LinkedIn"}
                    </a>
                    .
                  </span>
                </p>
              )}
            </div>
          </div>
        </form>
      </div>
    </Section>
  );
}
