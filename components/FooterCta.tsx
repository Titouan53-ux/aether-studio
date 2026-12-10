"use client";

import { ArrowUpRight } from "lucide-react";
import { useReveal } from "@/components/useReveal";

const channels = [
  { label: "LinkedIn", href: "#contact" },
  { label: "Instagram", href: "#contact" },
  { label: "Écrire", href: "mailto:hello@aether.studio" },
];

export function FooterCta() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <footer id="contact" className="relative flex min-h-[100svh] flex-col justify-end px-5 pb-8 pt-32 md:px-16 md:pb-10">
      <div ref={ref}>
        <p className="text-[11px] uppercase tracking-[0.32em] text-[#C4B5FD]">Contact</p>
        <a
          href="mailto:hello@aether.studio"
          className="cta-link mt-6 block max-w-6xl font-display text-[clamp(3.1rem,9vw,8.4rem)] font-medium uppercase leading-[0.84] tracking-[-0.05em]"
        >
          Parlons de
          <br />
          votre projet
        </a>
        <p className="mt-8 max-w-md text-sm leading-relaxed text-zinc-300">
          Écrivez-nous. Nous répondons aux projets qui cherchent une expérience juste, pas un effet de plus.
        </p>
        <div className="mt-12 flex flex-col gap-8 border-t border-white/10 pt-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2 text-sm text-zinc-300">
            <a className="block transition-colors hover:text-white" href="mailto:hello@aether.studio">
              hello@aether.studio
            </a>
            <p>Basés à Paris. Projets à distance.</p>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {channels.map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  className="inline-flex items-center gap-1.5 text-sm text-zinc-300 transition-colors hover:text-white"
                >
                  {channel.label}
                  <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-8 text-[11px] uppercase tracking-[0.18em] text-zinc-500">
          © 2026 Aether Studio. Démonstration technique, studio fictif.
        </p>
      </div>
    </footer>
  );
}
