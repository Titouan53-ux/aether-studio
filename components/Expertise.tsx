"use client";

import { useReveal } from "@/components/useReveal";

const pillars = [
  {
    index: "01",
    title: "Design immersif",
    text: "Nous composons le récit, la typographie et la lumière pour que le visiteur sache où il est, et pourquoi il avance.",
    note: "Narration, typographie, lumière",
  },
  {
    index: "02",
    title: "Développement 3D & shaders",
    text: "Matières, caméra et particules sont écrites pour le temps réel : un objet qui répond au regard, sans voler la parole au contenu.",
    note: "Temps réel, dans le navigateur",
  },
  {
    index: "03",
    title: "Performance & SEO",
    text: "Le rendu vise soixante images par seconde. La page reste légère, sémantique, et lisible par les moteurs comme par les personnes.",
    note: "Vitesse, structure, indexation",
  },
];

export function Expertise() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section
      id="expertises"
      aria-labelledby="expertises-titre"
      className="flex min-h-[120svh] items-center px-5 py-28 md:px-16"
    >
      <div ref={ref} className="ml-auto w-full max-w-5xl">
        <p className="text-[11px] uppercase tracking-[0.32em] text-[#C4B5FD]">02 — Expertises</p>
        <h2
          id="expertises-titre"
          className="mt-4 max-w-xl text-balance font-display text-4xl font-medium leading-[1.02] tracking-[-0.04em] md:text-5xl"
        >
          Trois disciplines, une seule exigence.
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              tabIndex={0}
              className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl transition duration-500 hover:-translate-y-1 hover:border-white/25 focus-visible:-translate-y-1 focus-visible:border-white/25"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#8B5CF6]/25 opacity-0 blur-3xl transition duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
              />
              <p className="font-display text-sm tracking-[0.22em] text-[#C4B5FD]">{pillar.index}</p>
              <h3 className="mt-10 font-display text-[1.7rem] leading-tight tracking-[-0.03em]">{pillar.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300">{pillar.text}</p>
              <span className="mt-8 block h-px w-10 bg-white/20 transition-all duration-500 group-hover:w-full group-hover:bg-gradient-to-r group-hover:from-electric group-hover:to-neon group-focus-visible:w-full group-focus-visible:bg-gradient-to-r group-focus-visible:from-electric group-focus-visible:to-neon" />
              <p className="mt-4 max-h-0 overflow-hidden text-[11px] uppercase tracking-[0.18em] text-zinc-300 opacity-0 transition-all duration-500 group-hover:max-h-12 group-hover:opacity-100 group-focus-visible:max-h-12 group-focus-visible:opacity-100">
                {pillar.note}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
