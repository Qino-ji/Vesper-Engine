import type { TransitionExecutor } from "@vesper/shared";

const wait = (duration: number): Promise<void> => new Promise((resolve) => window.setTimeout(resolve, duration));

export const builtInTransitions: Record<string, TransitionExecutor> = {
  fade: async (element, options) => {
    options.hooks?.onStart?.();
    element.animate([{ opacity: 0 }, { opacity: 1 }], { duration: options.duration, easing: options.easing });
    await wait(options.duration);
    options.hooks?.onComplete?.();
  },
  dissolve: async (element, options) => {
    options.hooks?.onStart?.();
    element.animate([{ filter: "blur(8px)", opacity: 0 }, { filter: "blur(0)", opacity: 1 }], { duration: options.duration, easing: options.easing });
    await wait(options.duration);
    options.hooks?.onComplete?.();
  },
  "slide-left": async (element, options) => {
    options.hooks?.onStart?.();
    element.animate([{ transform: "translateX(100%)" }, { transform: "translateX(0)" }], { duration: options.duration, easing: options.easing });
    await wait(options.duration);
    options.hooks?.onComplete?.();
  },
  "slide-right": async (element, options) => {
    options.hooks?.onStart?.();
    element.animate([{ transform: "translateX(-100%)" }, { transform: "translateX(0)" }], { duration: options.duration, easing: options.easing });
    await wait(options.duration);
    options.hooks?.onComplete?.();
  },
  zoom: async (element, options) => {
    options.hooks?.onStart?.();
    element.animate([{ transform: "scale(0.96)" }, { transform: "scale(1)" }], { duration: options.duration, easing: options.easing });
    await wait(options.duration);
    options.hooks?.onComplete?.();
  },
  shake: async (element, options) => {
    options.hooks?.onStart?.();
    element.animate([{ transform: "translateX(0)" }, { transform: "translateX(-8px)" }, { transform: "translateX(8px)" }, { transform: "translateX(0)" }], { duration: options.duration, easing: options.easing });
    await wait(options.duration);
    options.hooks?.onComplete?.();
  }
};
