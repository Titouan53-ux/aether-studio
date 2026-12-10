"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { scrollBridge, scrollTo } from "@/lib/scroll";

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const lines = root.querySelectorAll<HTMLElement>("[data-line]");
    const fades = root.querySelectorAll<HTMLElement>("[data-fade]");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const play = () => {
      if (reduced) return;
      gsap.fromTo(
        lines,
        { yPercent: 110 },
        { yPercent: 0, duration: 1.25, stagger: 0.08, ease: "power4.out" },
      );
      gsap.fromTo(
        fades,
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 1, delay: 0.32, stagger: 0.08, ease: "power3.out" },
      );
    };

    if (!reduced) {
      gsap.set(lines, { yPercent: 110 });
      gsap.set(fades, { autoAlpha: 0 });
    }

    if (scrollBridge.entered) play();
    window.addEventListener("aether-enter", play);

    return () => {
      window.removeEventListener("aether-enter", play);
      gsap.killTweensOf(lines);
      gsap.killTweensOf(fades);
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id="hero"
      className="relative flex h-[100svh] flex-col items-center justify-center px-5 pt-16 text-center"
    >
      <p
        data-fade
        className="mb-6 text-[11px] uppercase tracking-[0.34em] text-[#C4B5FD]"
      >
        Studio d’expériences numériques
      </p>
      <h1 className="max-w-[16ch] font-display text-[clamp(2.15rem,7.5vw,8.4rem)] font-medium uppercase leading-[0.86] tracking-[-0.045em] [text-shadow:0_18px_50px_rgba(0,0,0,0.45)]">
        <span className="block overflow-hidden">
          <span data-line className="block">
            Nous sculptons
          </span>
        </span>
        <span className="block overflow-hidden">
          <span data-line className="block">
            le futur du web
          </span>
        </span>
      </h1>
      <p
        data-fade
        className="mt-8 max-w-md text-pretty text-sm leading-relaxed text-zinc-300 sm:text-base"
      >
        Des expériences sur mesure, où la direction artistique et l’ingénierie WebGL avancent d’un même geste.
      </p>
      <button
        data-fade
        type="button"
        className="mt-14 flex flex-col items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-zinc-400"
        onClick={() => scrollTo("#philosophie")}
      >
        Défiler
        <span className="relative h-12 w-px overflow-hidden bg-white/15" aria-hidden="true">
          <span className="animate-scroll-line absolute inset-x-0 top-0 h-1/2 bg-paper" />
        </span>
      </button>
    </section>
  );
}
