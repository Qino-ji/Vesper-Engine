import type { AssetRecord } from "./asset";
import type { Command } from "./command";
import type { TransitionExecutor } from "./transition";

export interface VesperPluginApi {
  registerTransition?: (name: string, executor: TransitionExecutor) => void;
  registerAsset?: (asset: AssetRecord) => void;
  registerCommand?: (command: Command<unknown>) => void;
}

export interface VesperPlugin {
  name: string;
  init(api: VesperPluginApi): void | Promise<void>;
}

export function assertPluginName(name: string): void {
  if (typeof name !== "string" || name.trim().length === 0) {
    throw new Error("Plugin name is required.");
  }
}

export function assertPluginNameAvailable(name: string, names: ReadonlySet<string>, action: "loaded" | "registered"): void {
  assertPluginName(name);

  if (names.has(name)) {
    throw new Error(`Plugin already ${action}: ${name}`);
  }
}

export function isVesperPlugin(plugin: unknown): plugin is VesperPlugin {
  if (typeof plugin !== "object" || plugin === null) {
    return false;
  }

  const candidate = plugin as VesperPlugin;

  return typeof candidate.name === "string" && candidate.name.trim().length > 0 && typeof candidate.init === "function";
}

export function assertVesperPlugin(plugin: unknown): asserts plugin is VesperPlugin {
  if (!isVesperPlugin(plugin)) {
    throw new Error("Invalid Vesper plugin");
  }
}
