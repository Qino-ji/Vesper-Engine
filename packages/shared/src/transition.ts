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

export type TransitionExecutor = (
  element: HTMLElement,
  options: Required<Pick<TransitionOptions, "duration" | "easing">> & Omit<TransitionOptions, "duration" | "easing">
) => Promise<void>;
