"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer, Noise } from "@react-three/postprocessing";
import { CameraRig, MotionBridge } from "@/components/canvas/CameraRig";
import { Particles } from "@/components/canvas/Particles";
import { Sculpture } from "@/components/canvas/Sculpture";

export function Scene({ quality }: { quality: "high" | "low" }) {
  return (
    <>
      <color attach="background" args={["#050505"]} />
      <fog attach="fog" args={["#050505", 9, 18]} />
      <MotionBridge />
      <CameraRig />
      <ambientLight intensity={0.28} />
      <directionalLight position={[5, 4, 6]} intensity={2.4} color="#f4f4f5" />
      <directionalLight position={[-6, -1, 2]} intensity={1.6} color="#8B5CF6" />
      <directionalLight position={[3, -4, 4]} intensity={1.15} color="#3B82F6" />
      <Sculpture quality={quality} />
      <Particles count={quality === "high" ? 160 : 80} />
      {quality === "high" ? <AdaptiveGrade /> : null}
    </>
  );
}

function AdaptiveGrade() {
  const [enabled, setEnabled] = useState(false);
  const phase = useRef<"sample" | "trial" | "done">("sample");
  const frames = useRef(0);
  const start = useRef<number | null>(null);

  useFrame((state) => {
    if (phase.current === "done") return;
    const now = state.clock.elapsedTime;
    if (start.current === null) start.current = now;
    frames.current += 1;
    const elapsed = now - start.current;
    if (elapsed < 0.7) return;

    const fps = frames.current / elapsed;
    frames.current = 0;
    start.current = now;

    if (phase.current === "sample") {
      phase.current = fps >= 58 ? "trial" : "done";
      if (fps >= 58) setEnabled(true);
      return;
    }

    phase.current = "done";
    if (fps < 52) setEnabled(false);
  });

  if (!enabled) return null;

  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      <Bloom intensity={0.16} luminanceThreshold={0.88} luminanceSmoothing={0.22} mipmapBlur />
      <Noise opacity={0.022} />
    </EffectComposer>
  );
}
