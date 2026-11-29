// Movimento compartilhado do site.
// O conteúdo nunca começa invisível: ele só "assenta" (desliza alguns pixels)
// quando entra na tela. Assim nada some se a animação não rodar.

export const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export function settle(delay = 0, distance = 24) {
  return {
    initial: { y: distance },
    whileInView: { y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.9, ease: easeOutExpo, delay },
  } as const;
}
