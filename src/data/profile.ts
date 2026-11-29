// Seus dados pessoais e de contato.
// Edite aqui: o site inteiro lê estas informações.

export const profile: {
  name: string;
  shortName: string;
  role: string;
  location: string;
  availability: string;
  lead: string;
  photo: { src: string; alt: string };
  whatsapp: string;
  whatsappMessage: string;
  cvUrl: string;
  linkedin: string;
  github: string;
} = {
  name: "Italo Butinholi Mendes",
  shortName: "Italo B. Mendes",
  role: "Técnico de Suporte de TI",
  location: "Juiz de Fora, MG",
  availability: "Disponível para vagas",
  lead:
    "Três anos resolvendo os problemas de tecnologia de quem precisa trabalhar, e automatizando o que dá para automatizar. Procuro vaga em suporte ou infraestrutura de TI, presencial ou híbrida em Juiz de Fora, ou remota.",

  photo: {
    src: "/images/italo.webp",
    alt: "Foto de Italo Butinholi Mendes, de barba e camiseta cinza, sobre fundo escuro",
  },

  // Número no formato internacional, só dígitos: 55 (Brasil) + DDD + número.
  // Vazio = o botão de WhatsApp leva ao formulário de contato.
  whatsapp: "5532984346776",
  whatsappMessage: "Olá, Italo! Vi seu portfólio e gostaria de conversar.",

  // O PDF fica em public/. Para trocar o currículo, substitua o arquivo
  // mantendo o mesmo nome. Vazio = o botão de currículo não aparece.
  cvUrl: "/curriculo-italo-butinholi-mendes.pdf",

  linkedin: "https://www.linkedin.com/in/italo-butinholi-mendes/",
  github: "https://github.com/ItaloBM",
};

/** Ficha técnica exibida no topo, ao lado da foto. */
export const specSheet: { label: string; value: string }[] = [
  { label: "Função", value: "Suporte de TI e infraestrutura" },
  { label: "Experiência", value: "3 anos na Web Certificados (2023–2026)" },
  { label: "Ferramentas", value: "Windows, Linux, Active Directory, redes, VoIP" },
  { label: "Formação", value: "Eng. de Software, UniAcademia (dez/2027)" },
  { label: "Status", value: "Disponível, início imediato" },
];

export function whatsappHref(): string | null {
  if (!profile.whatsapp) return null;
  const text = encodeURIComponent(profile.whatsappMessage);
  return `https://wa.me/${profile.whatsapp}?text=${text}`;
}
