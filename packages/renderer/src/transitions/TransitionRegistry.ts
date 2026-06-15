import { normalizeTransitionOptions, type ResolvedTransitionOptions, type TransitionExecutor, type TransitionOptions } from "@vesper/shared";

export class TransitionRegistry {
  private readonly executors = new Map<string, TransitionExecutor>();

  register(name: string, executor: TransitionExecutor): this {
    if (name.trim().length === 0) {
      throw new Error("Transition name is required");
    }

    if (typeof executor !== "function") {
      throw new Error("Transition executor is required");
    }

    this.executors.set(name, executor);
    return this;
  }

  has(name: string): boolean {
    return this.executors.has(name);
  }

  unregister(name: string): boolean {
    return this.executors.delete(name);
  }

  entries(): IterableIterator<[string, TransitionExecutor]> {
    return this.executors.entries();
  }

  all(): IterableIterator<readonly [string, TransitionExecutor]> {
    return this.entries();
  }

  async execute(name: string, element: HTMLElement, options: TransitionOptions = {}): Promise<void> {
    const executor = this.executors.get(name);

    if (!executor) {
      throw new Error(`Transition not registered: ${name}`);
    }

    await executor(element, this.resolveOptions(options));
  }

  resolveOptions(options: TransitionOptions = {}): ResolvedTransitionOptions {
    return normalizeTransitionOptions(options);
  }
}
