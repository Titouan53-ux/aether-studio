import type Lenis from "lenis";

export const scrollBridge = {
  progress: 0,
  pointerX: 0,
  pointerY: 0,
  pointerTargetX: 0,
  pointerTargetY: 0,
  mobile: false,
  reduce: false,
  locked: true,
  entered: false,
  sceneReady: false,
  navSolid: false,
  marks: [0, 0.22, 0.45, 0.68, 0.86],
  lenis: null as Lenis | null,
};

const SECTION_IDS = ["hero", "philosophie", "expertises", "etudes", "contact"];

export function measureMarks() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (max <= 0) return;

  scrollBridge.marks = SECTION_IDS.map((id) => {
    const el = document.getElementById(id);
    if (!el) return 0;
    return Math.min(1, Math.max(0, el.offsetTop / max));
  });
  scrollBridge.mobile = window.matchMedia("(max-width: 768px)").matches;
  scrollBridge.reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollTo(target: string) {
  if (scrollBridge.lenis && !scrollBridge.locked) {
    scrollBridge.lenis.scrollTo(target, { duration: 1.35 });
    return;
  }
  document.querySelector(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
