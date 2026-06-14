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
  if (name.trim().length === 0) {
    throw new Error("Plugin name is required.");
  }
}


export interface VesperPlugin {
  name: string;
  init(api: VesperPluginApi): void | Promise<void>;
}

export function assertPluginName(name: string): void {
  if (name.trim().length === 0) {
    throw new Error("Plugin name is required");
  }
}
