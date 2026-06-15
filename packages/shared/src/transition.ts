export interface TransitionHooks {
  onStart?: () => void;
  onProgress?: (progress: number) => void;
  onComplete?: () => void;
}

export interface TransitionOptions {
  duration?: number;
  easing?: string;
  hooks?: TransitionHooks;
  overrides?: Record<string, unknown>;
}

export type ResolvedTransitionOptions = Required<Pick<TransitionOptions, "duration" | "easing">> & Omit<TransitionOptions, "duration" | "easing">;

export type TransitionExecutor = (element: HTMLElement, options: ResolvedTransitionOptions) => Promise<void>;

export function normalizeTransitionOptions(options: TransitionOptions = {}): ResolvedTransitionOptions {
  const duration = typeof options.duration === "number" && Number.isFinite(options.duration) && options.duration >= 0 ? options.duration : 300;

  return {
    duration,
    easing: typeof options.easing === "string" && options.easing.trim().length > 0 ? options.easing : "ease",
    hooks: options.hooks,
    overrides: options.overrides
  };
}
