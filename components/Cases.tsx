"use client";

import type { PointerEvent } from "react";
import gsap from "gsap";
import { useReveal } from "@/components/useReveal";

const projects = [
  {
    sector: "Joaillerie",
    title: "Lumina",
    text: "Une chambre noire numérique. La pièce tourne dans une lumière précise, le texte reste au repos, le geste d’achat n’est jamais loin.",
    tags: ["Direction artistique", "WebGL"],
    visual: <LuminaVisual />,
  },
  {
    sector: "Culture",
    title: "Nébula",
    text: "Une exposition que l’on traverse en défilant. La caméra change de salle quand le propos change, pas avant.",
    tags: ["Scrollytelling", "Narration"],
    visual: <NebulaVisual />,
  },
  {
    sector: "Mobilité",
    title: "Vectra",
    text: "Un configurateur calme. La troisième dimension sert à choisir, à comparer, à décider. Le décor s’efface devant l’usage.",
    tags: ["Produit 3D", "Performance"],
    visual: <VectraVisual />,
  },
];

export function Cases() {
  const ref = useReveal<HTMLDivElement>();

  const onMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = event.currentTarget;
    const bounds = el.getBoundingClientRect();
    const px = (event.clientX - bounds.left) / bounds.width - 0.5;
    const py = (event.clientY - bounds.top) / bounds.height - 0.5;
    gsap.to(el, {
      rotateX: -py * 8,
      rotateY: px * 10,
      y: -8,
      transformPerspective: 980,
      duration: 0.45,
      ease: "power3.out",
    });
  };

  const onLeave = (event: PointerEvent<HTMLElement>) => {
    gsap.to(event.currentTarget, {
      rotateX: 0,
      rotateY: 0,
      y: 0,
      duration: 0.7,
      ease: "power3.out",
    });
  };

  return (
    <section id="etudes" aria-labelledby="etudes-titre" className="relative px-5 py-28 md:px-16 md:py-36">
      <div ref={ref} className="mx-auto max-w-6xl">
        <p className="text-[11px] uppercase tracking-[0.32em] text-[#C4B5FD]">03 — Études de cas</p>
        <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2
            id="etudes-titre"
            className="max-w-xl text-balance font-display text-4xl font-medium leading-[1.02] tracking-[-0.04em] md:text-5xl"
          >
            Ce que nous aimons construire.
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-zinc-300">
            Trois récits fictifs, pour montrer la gamme : un produit, une institution, un outil.
          </p>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              onPointerMove={onMove}
              onPointerLeave={onLeave}
              className="group relative h-[520px] overflow-hidden rounded-[28px] border border-white/10 bg-ink shadow-[0_24px_70px_rgba(0,0,0,0.35)] will-change-transform"
            >
              {project.visual}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 z-10 p-7">
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#C4B5FD]">{project.sector}</p>
                <h3 className="mt-3 font-display text-4xl tracking-[-0.04em]">{project.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">{project.text}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-white/15 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-zinc-300"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function LuminaVisual() {
  return (
    <div className="absolute inset-0 bg-[#07060a]" aria-hidden="true">
      <div className="absolute left-1/2 top-[38%] h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(244,244,245,0.95),rgba(244,244,245,0.08)_42%,transparent_70%)]" />
      <div className="absolute left-1/2 top-[38%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15" />
      <div className="absolute left-1/2 top-[38%] h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/30" />
      <div className="absolute left-1/2 top-[38%] h-14 w-14 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[#C4B5FD]/80" />
    </div>
  );
}

function NebulaVisual() {
  return (
    <div className="absolute inset-0 bg-[#07060f]" aria-hidden="true">
      <div className="absolute -left-10 top-6 h-56 w-56 rounded-full bg-[#8B5CF6]/45 blur-3xl" />
      <div className="absolute right-0 top-16 h-48 w-48 rounded-full bg-[#3B82F6]/40 blur-3xl" />
      <div className="absolute left-1/3 top-24 h-24 w-24 rounded-full bg-white/25 blur-2xl" />
      <svg className="absolute inset-x-0 top-10 h-56 w-full" viewBox="0 0 400 220">
        <ellipse cx="200" cy="110" rx="128" ry="46" fill="none" stroke="rgba(244,244,245,0.38)" />
        <ellipse
          cx="200"
          cy="110"
          rx="84"
          ry="30"
          fill="none"
          stroke="rgba(196,181,253,0.7)"
          transform="rotate(-16 200 110)"
        />
        <circle cx="316" cy="96" r="3.5" fill="#F4F4F5" />
      </svg>
    </div>
  );
}

function VectraVisual() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#05060a]" aria-hidden="true">
      <div
        className="absolute inset-x-[-12%] bottom-[-18%] h-[78%]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(59,130,246,0.38) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.38) 1px, transparent 1px)",
          backgroundSize: "46px 46px",
          transform: "perspective(280px) rotateX(58deg)",
          WebkitMaskImage: "linear-gradient(to top, black, transparent 82%)",
          maskImage: "linear-gradient(to top, black, transparent 82%)",
        }}
      />
      <div className="absolute inset-x-8 top-[42%] h-px bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent" />
      <div className="absolute left-1/2 top-[42%] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_28px_#3B82F6]" />
    </div>
  );
}
