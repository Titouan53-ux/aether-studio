"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { scrollTo } from "@/lib/scroll";

type MagneticButtonProps = {
  href: string;
  className?: string;
  children: ReactNode;
};

export function MagneticButton({ href, className, children }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const finePointer = useRef(true);

  useEffect(() => {
    finePointer.current = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) finePointer.current = false;
  }, []);

  const onMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el || !finePointer.current || event.pointerType !== "mouse") return;
    const bounds = el.getBoundingClientRect();
    const x = event.clientX - (bounds.left + bounds.width / 2);
    const y = event.clientY - (bounds.top + bounds.height / 2);
    gsap.to(el, { x: x * 0.38, y: y * 0.45, duration: 0.4, ease: "power3.out" });
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    gsap.to(el, { x: 0, y: 0, duration: 0.65, ease: "power3.out" });
  };

  return (
    <a
      ref={ref}
      href={href}
      className={className}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onClick={(event) => {
        if (!href.startsWith("#")) return;
        event.preventDefault();
        scrollTo(href);
      }}
    >
      {children}
    </a>
  );
}
