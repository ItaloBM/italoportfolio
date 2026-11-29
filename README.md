# Portfólio · Italo Butinholi Mendes

Portfólio pessoal de Italo Butinholi Mendes, Técnico de Suporte de TI em Juiz de Fora (MG).

No ar em: https://italobm-portfolio.netlify.app

Feito com **Vite + React + TypeScript + Tailwind CSS + Framer Motion**.

## Rodar no seu computador

Você precisa do [Node.js](https://nodejs.org) 20 ou mais novo.

```bash
npm install       # instala as dependências (só na primeira vez)
npm run dev       # abre o site em http://localhost:5173
npm run build     # gera a versão final na pasta dist/
npm run preview   # mostra a versão final em http://localhost:4173
```

## Onde editar o conteúdo

Todo o texto do site fica em arquivos simples dentro de `src/data/`. Você não precisa mexer nos componentes.

| Arquivo | O que tem |
|---|---|
| `src/data/profile.ts` | Nome, cargo, texto do topo, WhatsApp, currículo, LinkedIn, GitHub e ficha técnica |
| `src/data/experience.ts` | Experiência profissional |
| `src/data/projects.ts` | Projetos em destaque e a lista "Também desenvolvi" |
| `src/data/skills.ts` | Competências, formação, cursos e certificações |
| `src/components/About.tsx` | Texto da seção "Sobre mim" |

- **Adicionar um projeto:** copie um bloco `{ ... }` em `projects.ts` e edite. Imagens ficam em `public/images/` (de preferência `.webp`, com até 1200 px de largura).
- **Trocar o currículo:** substitua `public/curriculo-italo-butinholi-mendes.pdf` por um arquivo com o mesmo nome.
- **Trocar a foto:** substitua `public/images/italo.webp`.
- **Imagem de compartilhamento** (aparece ao colar o link no LinkedIn ou no WhatsApp): `public/og-image.png`, 1200x630.

## Publicar na Netlify

O arquivo `netlify.toml` já tem toda a configuração: comando `npm run build` e pasta `dist`.

1. Envie o código para o GitHub (branch `main`).
2. Na Netlify, abra o site `italobm-portfolio` e vá em **Site configuration → Build & deploy**. Confira se o site está ligado ao repositório `ItaloBM/italoportfolio`; se não estiver, use **Link repository**.
3. Toda vez que você enviar mudanças para o `main`, a Netlify publica sozinha.
4. **Formulário de contato:** em **Forms**, ative a detecção de formulários (**Enable form detection**) uma vez e faça um novo deploy. As mensagens aparecem no painel da Netlify. Para recebê-las por e-mail, vá em **Forms → Form notifications**.

## Estrutura

```
src/
  components/   seções do site (Hero, Experiência, Projetos…)
  data/         conteúdo editável
  lib/          configuração das animações
  index.css     cores, fontes e estilos globais
public/         imagens, currículo, favicon, robots.txt e sitemap
DESIGN.md       sistema visual do site (cores, tipografia, componentes)
PRODUCT.md      fatos sobre o Italo e o público do site
```
