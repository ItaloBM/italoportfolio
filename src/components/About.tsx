import { m } from "framer-motion";
import { Section } from "./ui/Section";
import { settle } from "../lib/motion";

const paragraphs = [
  "Entrei na Web Certificados como estagiário de suporte em novembro de 2023. Em outubro de 2025 fui efetivado como técnico e passei a responder pela gestão de TI da empresa: help desk N1/N2, Active Directory e controle de acessos, backups, redes, telefonia VoIP e as máquinas da equipe. Aprendi que um bom suporte é metade técnica, metade comunicação, e por isso também treino usuários e escrevo os procedimentos (SOPs).",
  "Também programo. Criei em Python uma ferramenta de extração de leads que deu tão certo que as planilhas geradas por ela passaram a ser vendidas pela empresa. Gosto de olhar para uma tarefa repetitiva e pensar em como ela pode ser automatizada.",
  "Curso Engenharia de Software na UniAcademia, com conclusão prevista para dezembro de 2027, e tenho formação técnica em Informática e em Mecânica. Procuro vaga em suporte ou infraestrutura de TI, com disponibilidade para começar já.",
];

export function About() {
  return (
    <Section id="sobre" title="Sobre mim" split>
      <m.div {...settle(0.05)} className="space-y-5 text-[1.125rem] leading-[1.75] text-muted">
        {/* Primeira frase em destaque: é o resumo que o recrutador precisa ler */}
        <p className="max-w-[60ch] font-display text-[1.5rem] leading-snug font-semibold tracking-[-0.01em] text-fg sm:text-[1.75rem]">
          Três anos de suporte de TI, de estagiário a responsável pela gestão de TI, e o hábito de automatizar o que atrasa as pessoas.
        </p>
        {paragraphs.map((p) => (
          <p key={p.slice(0, 24)} className="max-w-[65ch]">
            {p}
          </p>
        ))}
      </m.div>
    </Section>
  );
}
