"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { scrollBridge } from "@/lib/scroll";
import { Scene } from "@/components/canvas/Scene";

function detectQuality(): "high" | "low" {
  const mobile = window.matchMedia("(max-width: 768px)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cores = navigator.hardwareConcurrency ?? 8;
  scrollBridge.mobile = mobile;
  scrollBridge.reduce = reduce;
  if (mobile || reduce || cores <= 4) return "low";
  return "high";
}

export default function WebGLCanvas() {
  const [quality, setQuality] = useState<"high" | "low">(detectQuality);

  useEffect(() => {
    const onResize = () => {
      const mobile = window.matchMedia("(max-width: 768px)").matches;
      scrollBridge.mobile = mobile;
      if (mobile) setQuality("low");
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <Canvas
      dpr={quality === "high" ? [1, 1.25] : [1, 1]}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
        stencil: false,
        depth: true,
      }}
      camera={{ position: [0.42, 0.12, 6.05], fov: 31, near: 0.1, far: 40 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        gl.setClearColor("#050505");
        scrollBridge.sceneReady = true;
        window.dispatchEvent(new Event("aether-ready"));
      }}
    >
      <Scene quality={quality} />
    </Canvas>
  );
}
