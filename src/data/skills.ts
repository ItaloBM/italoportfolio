// Suas competências, formação e cursos.

export type SkillGroup = {
  title: string;
  icon: "support" | "infra" | "security" | "code";
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Suporte e atendimento",
    icon: "support",
    items: [
      "Help desk N1/N2",
      "Suporte remoto (AnyDesk, TeamViewer)",
      "Chamados e SLA (TIFLUX)",
      "Certificados digitais, tokens e drivers",
      "Treinamento de usuários",
      "Documentação e SOPs",
    ],
  },
  {
    title: "Infraestrutura e redes",
    icon: "infra",
    items: [
      "Windows e Linux",
      "Manutenção e formatação de PCs",
      "Redes locais, Wi-Fi e cabeamento lógico",
      "VoIP e PABX",
      "Impressoras e periféricos",
    ],
  },
  {
    title: "Segurança e sistemas",
    icon: "security",
    items: ["Active Directory", "Controle de acessos", "Backup e restore", "Microsoft 365 e Google Workspace"],
  },
  {
    title: "Desenvolvimento e automação",
    icon: "code",
    items: ["Python", "SQL", "JavaScript e TypeScript", "React", "Git e GitHub", "Integração de APIs"],
  },
];

export type Education = {
  course: string;
  institution: string;
  period?: string;
};

export const education: Education[] = [
  {
    course: "Bacharelado em Engenharia de Software",
    institution: "UniAcademia",
    period: "Conclusão prevista para dez/2027",
  },
  {
    course: "Técnico em Informática",
    institution: "Escola Estadual Professor Botelho Reis (Pronatec)",
  },
  {
    course: "Técnico em Mecânica",
    institution: "IF Sudeste MG, Câmpus Juiz de Fora",
    period: "Concluído em ago/2019",
  },
];

export type Course = {
  title: string;
  issuer: string;
  date: string;
};

/** Cursos e certificações, do mais recente para o mais antigo. */
export const courses: Course[] = [
  { title: "Formação de Consultores Sankhya (ERP)", issuer: "Universidade Sankhya", date: "Em andamento" },
  { title: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy", date: "mar/2026" },
  { title: "AWS Educate Getting Started With Compute", issuer: "Amazon Web Services", date: "mai/2025" },
  { title: "Fundamentos para uma Carreira em Cibersegurança", issuer: "Microsoft e LinkedIn", date: "abr/2025" },
  { title: "Fundamentos de Docker e Git e GitHub", issuer: "LinkedIn Learning", date: "mar/2025" },
  { title: "Desenvolvimento Web Front-End e Back-End Completo", issuer: "Codi Academy", date: "2024" },
];
