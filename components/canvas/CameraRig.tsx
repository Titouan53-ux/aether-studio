"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { scrollBridge } from "@/lib/scroll";
import { desktopShots, shotAt, type Shot } from "@/lib/shots";

function dampShot(current: Shot, target: Shot, lambda: number, delta: number): Shot {
  return {
    px: THREE.MathUtils.damp(current.px, target.px, lambda, delta),
    py: THREE.MathUtils.damp(current.py, target.py, lambda, delta),
    pz: THREE.MathUtils.damp(current.pz, target.pz, lambda, delta),
    lx: THREE.MathUtils.damp(current.lx, target.lx, lambda, delta),
    ly: THREE.MathUtils.damp(current.ly, target.ly, lambda, delta),
    lz: THREE.MathUtils.damp(current.lz, target.lz, lambda, delta),
  };
}

export function MotionBridge() {
  useFrame((_, delta) => {
    const step = Math.min(delta, 0.05);
    scrollBridge.pointerX = THREE.MathUtils.damp(
      scrollBridge.pointerX,
      scrollBridge.pointerTargetX,
      2.6,
      step,
    );
    scrollBridge.pointerY = THREE.MathUtils.damp(
      scrollBridge.pointerY,
      scrollBridge.pointerTargetY,
      2.6,
      step,
    );
  });
  return null;
}

export function CameraRig() {
  const camera = useThree((state) => state.camera) as THREE.PerspectiveCamera;
  const current = useRef<Shot>({ ...desktopShots[0] });

  useFrame((_, delta) => {
    const step = Math.min(delta, 0.05);
    const desired = shotAt(scrollBridge.progress, scrollBridge.marks, scrollBridge.mobile);
    const lambda = scrollBridge.reduce ? 12 : 2.35;
    current.current = dampShot(current.current, desired, lambda, step);
    const shot = current.current;
    const px = scrollBridge.reduce ? 0 : scrollBridge.pointerX;
    const py = scrollBridge.reduce ? 0 : scrollBridge.pointerY;

    camera.position.set(shot.px + px * 0.32, shot.py - py * 0.2, shot.pz);
    camera.lookAt(shot.lx + px * 0.12, shot.ly - py * 0.06, shot.lz);

    const targetFov = scrollBridge.mobile ? 40 : 31;
    if (Math.abs(camera.fov - targetFov) > 0.02) {
      camera.fov = THREE.MathUtils.damp(camera.fov, targetFov, 3, step);
      camera.updateProjectionMatrix();
    }
  });

  return null;
}
