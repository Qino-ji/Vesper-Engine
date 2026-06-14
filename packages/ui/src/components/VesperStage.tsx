"use client";

import { useEffect, useRef, useState } from "react";
import { PixiRenderer } from "@vesper/renderer";

export interface VesperStageProps {
  width?: number;
  height?: number;
}

export function VesperStage({ width = 1280, height = 720 }: VesperStageProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let renderer: PixiRenderer | undefined;
    let active = true;

    async function mount(): Promise<void> {
      if (!mountRef.current) {
        return;
      }

      renderer = await PixiRenderer.create({ width, height });
      mountRef.current.replaceChildren(renderer.canvas);

      if (active) {
        setReady(true);
      }
    }

    void mount();

    return () => {
      active = false;
      void renderer?.destroy();
    };
  }, [height, width]);

  return (
    <section className="vesper-stage">
      <div ref={mountRef} className="vesper-stage__canvas" aria-label="Vesper renderer" />
      <p className="vesper-stage__status">{ready ? "Renderer ready" : "Loading renderer"}</p>
    </section>
  );
}
