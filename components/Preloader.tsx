"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { scrollBridge } from "@/lib/scroll";

export function Preloader() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const overlay = overlayRef.current;
    const number = numberRef.current;
    const bar = barRef.current;
    if (!overlay || !number || !bar) return;

    document.documentElement.style.overflow = "hidden";

    let finished = false;
    let ready = scrollBridge.sceneReady;
    let exited = false;
    const value = { v: 0 };

    const exit = () => {
      if (exited) return;
      exited = true;
      gsap.to(overlay, {
        yPercent: -100,
        duration: 1.15,
        ease: "power4.inOut",
        onStart: () => {
          scrollBridge.entered = true;
          window.dispatchEvent(new Event("aether-enter"));
        },
        onComplete: () => {
          scrollBridge.locked = false;
          scrollBridge.lenis?.start();
          document.documentElement.style.overflow = "";
          setGone(true);
        },
      });
    };

    const tryExit = () => {
      if (finished && ready) exit();
    };

    const tween = gsap.to(value, {
      v: 100,
      duration: 2.15,
      ease: "power2.inOut",
      onUpdate: () => {
        number.textContent = String(Math.round(value.v)).padStart(3, "0");
        bar.style.transform = `scaleX(${value.v / 100})`;
      },
      onComplete: () => {
        finished = true;
        tryExit();
      },
    });

    const onReady = () => {
      ready = true;
      scrollBridge.sceneReady = true;
      tryExit();
    };

    window.addEventListener("aether-ready", onReady);
    const failsafe = window.setTimeout(onReady, 7000);

    return () => {
      tween.kill();
      window.removeEventListener("aether-ready", onReady);
      window.clearTimeout(failsafe);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink px-6 py-7 md:px-10 md:py-9"
      role="status"
      aria-live="polite"
    >
      <p className="sr-only">Chargement de l’expérience Aether Studio</p>
      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.32em] text-zinc-400">
        <span>Aether Studio</span>
        <span>Chargement</span>
      </div>
      <div className="flex flex-col items-start justify-end gap-8 sm:flex-row sm:items-end sm:justify-between">
        <p className="max-w-[14rem] text-sm leading-relaxed text-zinc-400">
          Préparation de la matière, de la lumière et du mouvement.
        </p>
        <span
          ref={numberRef}
          aria-hidden="true"
          className="font-display text-[clamp(4.5rem,18vw,10.5rem)] leading-none tracking-[-0.06em] tabular-nums"
        >
          000
        </span>
      </div>
      <div className="h-px w-full bg-white/10" aria-hidden="true">
        <span ref={barRef} className="block h-px w-full origin-left scale-x-0 bg-paper" />
      </div>
    </div>
  );
}
