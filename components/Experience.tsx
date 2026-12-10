"use client";

import dynamic from "next/dynamic";
import { Component, type ErrorInfo, type ReactNode } from "react";
import { scrollBridge } from "@/lib/scroll";

const WebGLCanvas = dynamic(() => import("@/components/canvas/WebGLCanvas"), {
  ssr: false,
});

class WebGLErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    scrollBridge.sceneReady = true;
    window.dispatchEvent(new Event("aether-ready"));
  }

  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

export function Experience() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <WebGLErrorBoundary>
        <WebGLCanvas />
      </WebGLErrorBoundary>
    </div>
  );
}
