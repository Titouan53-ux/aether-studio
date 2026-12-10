"use client";

import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";
import { scrollTo } from "@/lib/scroll";

export function Navigation() {
  return (
    <header
      id="site-nav"
      className="fixed inset-x-3 top-[max(0.75rem,env(safe-area-inset-top))] z-50 flex items-center justify-between rounded-full border px-3 py-2 md:inset-x-8 md:px-5 md:py-2.5"
    >
      <a
        href="#hero"
        className="flex items-center gap-3 text-paper"
        onClick={(event) => {
          event.preventDefault();
          scrollTo("#hero");
        }}
      >
        <span className="relative grid h-8 w-8 place-items-center" aria-hidden="true">
          <span className="absolute inset-0 rounded-full border border-white/40" />
          <span className="h-1.5 w-1.5 rounded-full bg-paper" />
        </span>
        <span className="font-display text-[12px] tracking-[0.32em] sm:text-[13px]">AETHER</span>
      </a>
      <MagneticButton
        href="#contact"
        className="inline-flex items-center gap-2 rounded-full bg-paper px-3.5 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:bg-white sm:px-5 sm:text-[11px]"
      >
        Démarrer un projet
        <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
      </MagneticButton>
    </header>
  );
}
