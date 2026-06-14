import type { TransitionExecutor, TransitionOptions } from "@vesper/shared";

export class TransitionRegistry {
  private readonly executors = new Map<string, TransitionExecutor>();

  register(name: string, executor: TransitionExecutor): this {
    if (name.trim().length === 0) {
      throw new Error("Transition name is required.");
    }

    this.executors.set(name, executor);
    return this;
  }

  async execute(name: string, element: HTMLElement, options: TransitionOptions = {}): Promise<void> {
    const executor = this.executors.get(name);

    if (!executor) {
      throw new Error(`Transition not registered: ${name}`);
    }

    await executor(element, {
      duration: options.duration ?? 300,
      easing: options.easing ?? "ease",
      ...options
    });
  }
}
