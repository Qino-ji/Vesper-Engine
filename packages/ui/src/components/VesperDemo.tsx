"use client";

import { useEffect, useRef, useState } from "react";
import { AssetRegistry } from "@vesper/assets";
import { VesperEngine } from "@vesper/core";
import { demoAssets, demoScript } from "@vesper/demo";
import { builtInTransitions, TransitionRegistry } from "@vesper/renderer";
import { createDomRuntime, type DomRuntime } from "@vesper/runtime-dom";

export function VesperDemo() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [status, setStatus] = useState("Loading demo");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let runtime: DomRuntime | undefined;
    let active = true;

    async function mount(): Promise<void> {
      if (!mountRef.current) {
        return;
      }

      try {
        const assets = new AssetRegistry();
        assets.registerMany(demoAssets);

        const transitions = new TransitionRegistry();

        for (const [name, executor] of Object.entries(builtInTransitions)) {
          transitions.register(name, executor);
        }

        runtime = createDomRuntime({
          target: mountRef.current,
          assetRegistry: assets,
          transitionRegistry: transitions
        });

        const engine = new VesperEngine({
          assetRegistry: assets,
          runtime
        });

        setStatus("Running demo script");
        await engine.executeScript(demoScript);
        setStatus("Demo complete");
      } catch (caught) {
        if (active) {
          setError(caught instanceof Error ? caught.message : "Unknown demo error");
          setStatus("Demo failed");
        }
      }
    }

    void mount();

    return () => {
      active = false;
      runtime?.destroy();
    };
  }, []);

  return (
    <section className="vesper-demo">
      <div className="vesper-demo__header">
        <div>
          <h2>End-to-end demo</h2>
          <p>@vesper/runtime-dom executes a real Vesper script in the browser.</p>
        </div>
        <span className="vesper-demo__status">{status}</span>
      </div>
      <div ref={mountRef} className="vesper-demo__stage" aria-live="polite" />
      {error ? <p className="vesper-demo__error">{error}</p> : null}
    </section>
  );
}
