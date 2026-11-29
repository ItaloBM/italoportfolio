// Sua experiência profissional, da mais recente para a mais antiga.
// Para adicionar um emprego, copie um bloco { ... } e edite.
// Em "tasks", o texto antes de ": " aparece em destaque (ex.: "Help desk: ...").

export type Experience = {
  company: string;
  url?: string;
  role: string;
  period?: string; // ex.: "nov/2023 – nov/2026". Deixe sem se não quiser mostrar datas.
  steps?: { title: string; period?: string }[]; // etapas dentro da empresa
  tasks: string[];
  highlight?: { title: string; text: string };
};

export const experience: Experience[] = [
  {
    company: "Web Certificados",
    role: "Técnico de Suporte de TI e responsável pela gestão de TI",
    period: "nov/2023 – nov/2026",
    steps: [
      { title: "Estagiário de suporte", period: "nov/2023" },
      { title: "Técnico e gestão de TI", period: "out/2025" },
    ],
    tasks: [
      "Help desk N1/N2: atendimento a colaboradores e clientes, presencial e remoto (AnyDesk, TeamViewer), com chamados e SLA no TIFLUX",
      "Infraestrutura e redes: manutenção de estações e periféricos, redes locais e Wi-Fi, Windows e Linux, telefonia VoIP (PABX e aparelhos IP)",
      "Segurança e backups: administração do Active Directory, controle de acessos, políticas de segurança e rotinas de backup e restore",
      "Certificados digitais: emissão, instalação e configuração de certificados, tokens e drivers",
      "Desenvolvimento e automação: sistemas web internos (como o controle de estoque do financeiro, feito em dupla) e scripts em Python e SQL",
      "Treinamento e documentação: capacitação de usuários e criação de manuais e procedimentos (SOPs)",
    ],
    highlight: {
      title: "Uma automação que gerou um produto",
      text: "Criei em Python uma ferramenta que consultava dados de CNPJ e montava listas de empresas por segmento para prospecção. Deu tão certo que as planilhas geradas por ela viraram um produto vendido pela empresa.",
    },
  },
  {
    company: "Luma Tech",
    url: "https://lumatech.dev.br",
    role: "Desenvolvedor front-end (freelance) e serviços de TI",
    period: "set/2026 – out/2026",
    tasks: [
      "Site institucional: desenvolvido em React e TypeScript, com layout responsivo, assistente virtual e publicação com configuração de domínio",
      "Serviços de TI: atendimento de demandas de suporte para a empresa",
    ],
  },
];
