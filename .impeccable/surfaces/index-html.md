---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface brief: home (single-page portfolio)

Mode: Persuade. The visitor is a recruiter for IT support/infra roles, often on a phone, with about 30 seconds. Action: contact via WhatsApp, download the CV, or send the form. Proof: Web Certificados (2023–2026, intern → hired), the lead automation that became a company product, Luma Tech services plus its site, Street Security, and the FURIA challenge as a secondary item. Constraints: PRODUCT.md. Code-led build (no image generation).

Sections: Hero (+ spec sheet) · Sobre · Experiência (history timeline) · Projetos (featured + "Também desenvolvi") · Competências · Formação · Contato · footer.

Open decisions the owner must supply:
- WhatsApp number.
- CV PDF.
- Certifications or courses.
- Approval of the headshot.
- Screenshots for Luma Tech.

## Direction contract

THESIS: A support technician who reads in 30 seconds. It is the portfolio format recruiters already know, executed at brittanychiang.com craft. It refuses the Bootstrap template the old site was: no stock hero image, no service cards, no centered h1 over a grid.

OWN-WORLD: Deep ink-navy ground (not pure black). Raised slate surfaces separated by hairline borders, not shadows. Text is cool off-white with slate-tinted secondary text. One accent: a "disponível" status green, used only for status, links and the primary action. Display type is Bricolage Grotesque, tight and heavy. Body is Hanken Grotesk. JetBrains Mono is used only for data such as dates and spec-sheet values. Icons come from Lucide.

STORY: The visitor learns that Italo is an IT support technician from Juiz de Fora with three years at Web Certificados. They believe it because of real dates, tasks, tools and an automation that became a product. Then they tap WhatsApp or download the CV.

FIRST VIEWPORT: At 1440, on the left is a status pill ("Disponível para vagas · Juiz de Fora, MG"), then the name at roughly 5.5rem, the role line, one lead sentence, and the CTAs "Chamar no WhatsApp" (primary, green) and "Baixar currículo". On the right is the headshot, with the spec-sheet card (Função, Experiência, Ferramentas, Formação, Status) overlapping its lower edge. On a 390px phone the order is pill, name, role, lead, then the CTAs, all inside the first screen. The photo and spec sheet follow.

FORM: canon, the standing exit the owner chose after three rounds and fused with Manual Técnico's spec sheet and Chamado Resolvido's history timeline. Seed: seed:416e18a3c8e97a1f. Signature interaction: in the Experiência timeline, the active entry's dot and line fill with the accent as it scrolls into view, and each entry expands its tasks. Motion grammar: one orchestrated hero entrance with a staggered fade and rise, after which sections reveal once on scroll. Project cards lift their border to accent and shift the image on hover. Everything is disabled under prefers-reduced-motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
