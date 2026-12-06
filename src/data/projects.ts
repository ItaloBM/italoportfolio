// Seus projetos. Para adicionar ou remover, edite as listas abaixo.
//
// featuredProjects: aparecem grandes, com imagem.
// otherProjects: aparecem na lista "Também desenvolvi".
// Imagens ficam em public/images/ (use .webp com até ~1200px de largura).

export type Project = {
  title: string;
  description: string;
  role?: string; // o que você fez
  tags: string[];
  url?: string; // site no ar (vira o link "Ver site")
  links?: { label: string; url: string }[]; // use no lugar de url quando houver mais de um site
  repo?: string; // código no GitHub
  repos?: { label: string; url: string }[]; // use no lugar de repo quando houver mais de um repositório
  image?: { src: string; alt: string };
  note?: string; // aviso curto, ex.: "Descontinuado"
};

export const featuredProjects: Project[] = [
  {
    title: "Luma Tech",
    description:
      "Site institucional de uma empresa de suporte de TI, redes e servidores de Juiz de Fora, onde também presto serviços de TI.",
    role: "Desenvolvimento do site (freelance, 2026)",
    tags: ["React", "TypeScript", "Site institucional"],
    url: "https://lumatech.dev.br",
    image: {
      src: "/images/lumatech.webp",
      alt: "Página inicial do site da Luma Tech, com o título 'Tecnologia que move negócios' sobre fundo escuro",
    },
  },
  {
    title: "Energia JF",
    description:
      "Site de uma empresa de energia solar por assinatura de Juiz de Fora, com simulador que calcula a economia na conta de luz, pré-cadastro e contato direto pelo WhatsApp.",
    role: "Desenvolvimento do site (freelance)",
    tags: ["React", "Tailwind CSS", "Landing page"],
    url: "https://energiajf.com.br",
    image: {
      src: "/images/energiajf.webp",
      alt: "Página inicial do site da Energia JF, com o título 'Reduza sua conta de luz' e um simulador de economia sobre foto de placas solares",
    },
  },
  {
    title: "Street Security",
    description:
      "Site para moradores de São João Nepomuceno avisarem a prefeitura sobre buracos e problemas de pavimentação, agilizando o conserto das ruas.",
    tags: ["Web", "Serviço público"],
    url: "https://street-phi.vercel.app",
    image: {
      src: "/images/street-security.webp",
      alt: "Página inicial do Street Security, com foto aérea de São João Nepomuceno e o botão amarelo 'Reportar'",
    },
  },
];

export const otherProjects: Project[] = [
  {
    title: "Administração de banco de dados",
    description:
      "Banco MySQL de uma agência de serviços de TI, em duas etapas: integridade dos dados (chaves, restrições e regras de negócio) e segurança, com usuários e permissões separados (GRANT/REVOKE) e senhas guardadas com hash SHA-256.",
    tags: ["MySQL", "SQL", "Controle de acesso", "Faculdade"],
    repos: [
      { label: "Integridade", url: "https://github.com/ItaloBM/Projeto-Pratico-de-Integridade-Em-Banco-de-Dados" },
      { label: "Segurança", url: "https://github.com/ItaloBM/Projeto-Pratico-Banco-de-Dados-Seguro" },
    ],
  },
  {
    title: "Controle de processos seletivos",
    description:
      "Sistema para organizar os processos seletivos da Web Certificados, feito em equipe como trabalho da faculdade. Participei do protótipo no Figma e do front-end.",
    tags: ["Figma", "Front-end", "Faculdade"],
    repo: "https://github.com/ItaloBM/Project-Selection-Process-Control",
  },
  {
    title: "CopaBot",
    description:
      "Chatbot sobre as Copas do Mundo, feito em grupo para a disciplina de IA. Responde perguntas diretas por processamento de linguagem e, nas abertas, busca o contexto num banco vetorial e consulta um modelo de linguagem (RAG).",
    tags: ["Python", "Flask", "NLTK", "RAG", "Faculdade"],
    repo: "https://github.com/ItaloBM/Trabalho_Inteligencia-Artificial_Chatbot",
  },
  {
    title: "Desafio técnico FURIA",
    description:
      "Dois apps para fãs da FURIA Esports, feitos com Lovable para um desafio técnico: o chatbot PantherTalk e o FURIA Fan App.",
    tags: ["Lovable", "IA", "Desafio técnico"],
    links: [
      { label: "PantherTalk", url: "https://panthertalk.lovable.app" },
      { label: "FURIA Fan App", url: "https://know-your-furia-verse.lovable.app" },
    ],
  },
  {
    title: "Hyper Cube 3D",
    description:
      "Jogo de cubo mágico em 3D (2x2, 3x3 e 4x4) com cronômetro para speedrun, feito para a disciplina de Desenvolvimento de Jogos.",
    tags: ["JavaScript", "Three.js", "Faculdade"],
    links: [{ label: "Jogar", url: "https://hypercube3d.netlify.app" }],
    repo: "https://github.com/ItaloBM/HYPER_CUBE_3D-Speedrun_Challenge",
  },
  {
    title: "CineTrailers",
    description:
      "Site para explorar lançamentos de filmes e assistir aos trailers, com login, recuperação de senha e lista de favoritos.",
    tags: ["JavaScript", "Firebase", "API do TMDB"],
    url: "https://cinetraillers.netlify.app",
    repo: "https://github.com/ItaloBM/CineTrailers",
  },
];
