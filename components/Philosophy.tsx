"use client";

import { useReveal } from "@/components/useReveal";

export function Philosophy() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section
      id="philosophie"
      aria-labelledby="philosophie-titre"
      className="flex min-h-[120svh] items-center px-5 py-28 md:px-16"
    >
      <div
        ref={ref}
        className="w-full max-w-xl rounded-[28px] border border-white/10 bg-white/[0.045] p-7 shadow-[0_30px_80px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl md:p-12"
      >
        <p className="text-[11px] uppercase tracking-[0.32em] text-[#C4B5FD]">01 — Philosophie</p>
        <h2
          id="philosophie-titre"
          className="mt-6 text-balance font-display text-4xl font-medium leading-[1.02] tracking-[-0.04em] md:text-5xl"
        >
          La forme, la lumière, le code. Ensemble.
        </h2>
        <div className="mt-6 space-y-4 text-pretty text-[15px] leading-7 text-zinc-300">
          <p>
            Aether est un atelier d’expériences numériques. Nous ne posons pas un décor sur une page : nous composons un espace où le texte, la matière 3D et le défilement partagent le même rythme.
          </p>
          <p>
            Le design décide de ce que l’on doit ressentir. L’ingénierie WebGL décide de ce qui peut tenir dans un navigateur. Les deux se parlent dès le premier croquis, jusqu’au shader.
          </p>
        </div>
        <p className="mt-8 text-[11px] uppercase tracking-[0.28em] text-zinc-400">Forme · Lumière · Code</p>
      </div>
    </section>
  );
}
