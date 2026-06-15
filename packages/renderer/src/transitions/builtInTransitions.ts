import type { TransitionExecutor } from "@vesper/shared";

const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const complete = async (element: HTMLElement, options: Parameters<TransitionExecutor>[1], keyframes: Keyframe[]): Promise<void> => {
  element.getAnimations().forEach((animation) => animation.cancel());

  if (prefersReducedMotion()) {
    options.hooks?.onStart?.();
    options.hooks?.onProgress?.(1);
    options.hooks?.onComplete?.();
    return;
  }

  options.hooks?.onStart?.();
  options.hooks?.onProgress?.(0);

  const animation = element.animate(keyframes, {
    duration: options.duration,
    easing: options.easing,
    fill: "both"
  });

  const startedAt = performance.now();
  let frameId = 0;

  const tick = (): void => {
    const progress = Math.min(1, (performance.now() - startedAt) / options.duration);
    options.hooks?.onProgress?.(progress);

    if (progress < 1 && animation.playState !== "finished") {
      frameId = requestAnimationFrame(tick);
    }
  };

  frameId = requestAnimationFrame(tick);

  try {
    await animation.finished.catch(() => undefined);
  } finally {
    cancelAnimationFrame(frameId);
  }

  options.hooks?.onProgress?.(1);
  options.hooks?.onComplete?.();
};

export const builtInTransitions: Record<string, TransitionExecutor> = {
  fade: async (element, options) => {
    await complete(element, options, [{ opacity: 0 }, { opacity: 1 }]);
  },
  dissolve: async (element, options) => {
    await complete(element, options, [{ opacity: 0 }, { opacity: 1 }]);
  },
  "slide-left": async (element, options) => {
    await complete(element, options, [{ transform: "translateX(100%)" }, { transform: "translateX(0)" }]);
  },
  "slide-right": async (element, options) => {
    await complete(element, options, [{ transform: "translateX(-100%)" }, { transform: "translateX(0)" }]);
  },
  zoom: async (element, options) => {
    await complete(element, options, [{ transform: "scale(0.96)" }, { transform: "scale(1)" }]);
  },
  shake: async (element, options) => {
    await complete(element, options, [
      { transform: "translateX(0)" },
      { transform: "translateX(-8px)" },
      { transform: "translateX(8px)" },
      { transform: "translateX(-4px)" },
      { transform: "translateX(4px)" },
      { transform: "translateX(0)" }
    ]);
  }
};
