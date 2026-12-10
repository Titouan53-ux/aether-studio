"use client";

import { useEffect, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { measureMarks, scrollBridge } from "@/lib/scroll";

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (scrollBridge.entered) setLive(true);
    const onEnter = () => setLive(true);
    window.addEventListener("aether-enter", onEnter);
    return () => window.removeEventListener("aether-enter", onEnter);
  }, []);

  useEffect(() => {
    scrollBridge.reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollBridge.mobile = window.matchMedia("(max-width: 768px)").matches;

    const lenis = new Lenis({
      duration: 1.15,
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
      autoRaf: false,
      respectReducedMotion: true,
    });

    scrollBridge.lenis = lenis;
    if (scrollBridge.locked) lenis.stop();

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const onLenisScroll = (instance: Lenis) => {
      ScrollTrigger.update();
      const solid = instance.animatedScroll > 28;
      if (solid !== scrollBridge.navSolid) {
        scrollBridge.navSolid = solid;
        document.getElementById("site-nav")?.classList.toggle("is-solid", solid);
      }
    };

    const unsubscribe = lenis.on("scroll", onLenisScroll);

    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        scrollBridge.progress = self.progress;
      },
    });

    const onPointer = (event: PointerEvent) => {
      scrollBridge.pointerTargetX = (event.clientX / window.innerWidth) * 2 - 1;
      scrollBridge.pointerTargetY = (event.clientY / window.innerHeight) * 2 - 1;
    };
    const resetPointer = () => {
      scrollBridge.pointerTargetX = 0;
      scrollBridge.pointerTargetY = 0;
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("blur", resetPointer);

    const measure = () => measureMarks();
    measure();
    ScrollTrigger.addEventListener("refresh", measure);
    window.addEventListener("resize", measure);

    const fontsReady = document.fonts.ready.then(() => {
      measure();
      ScrollTrigger.refresh();
    });

    return () => {
      void fontsReady;
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("blur", resetPointer);
      window.removeEventListener("resize", measure);
      ScrollTrigger.removeEventListener("refresh", measure);
      unsubscribe();
      trigger.kill();
      gsap.ticker.remove(ticker);
      lenis.destroy();
      if (scrollBridge.lenis === lenis) scrollBridge.lenis = null;
    };
  }, []);

  return (
    <div className="relative z-10" inert={!live}>
      {children}
    </div>
  );
}
