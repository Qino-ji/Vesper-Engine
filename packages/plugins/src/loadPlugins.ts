import type { VesperPlugin } from "@vesper/shared";

export interface VesperPluginLoaderApi {
  registerPlugin: (plugin: VesperPlugin) => void;
}

export interface PluginLoaderOptions {
  plugins: readonly VesperPlugin[];
  validatePlugin?: (plugin: VesperPlugin) => boolean;
}

export function isVesperPlugin(plugin: VesperPlugin): boolean {
  return typeof plugin.name === "string" && plugin.name.trim().length > 0 && typeof plugin.init === "function";
}

export async function loadPlugins({ plugins, validatePlugin = isVesperPlugin }: PluginLoaderOptions): Promise<void> {
  const api: VesperPluginLoaderApi = {
    registerPlugin(plugin) {
      if (!validatePlugin(plugin)) {
        throw new Error(`Invalid plugin: ${plugin.name}`);
      }
    }
  };

  for (const plugin of plugins) {
    if (!validatePlugin(plugin)) {
      throw new Error(`Invalid plugin: ${plugin.name}`);
    }

    await plugin.init(api);
  }
}
