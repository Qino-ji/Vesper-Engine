import { assertPluginNameAvailable, assertVesperPlugin, type VesperPlugin, type VesperPluginApi } from "@vesper/shared";

export interface LoadedVesperPlugin {
  name: string;
  plugin: VesperPlugin;
}

export interface VesperPluginLoaderApi extends VesperPluginApi {
  registerPlugin: (plugin: VesperPlugin) => void;
}

export interface PluginLoaderOptions {
  plugins: readonly VesperPlugin[];
  validatePlugin?: (plugin: VesperPlugin) => boolean;
}

export function isVesperPlugin(plugin: VesperPlugin): boolean {
  return typeof plugin.name === "string" && plugin.name.trim().length > 0 && typeof plugin.init === "function";
}

export async function loadPlugins({ plugins, validatePlugin = isVesperPlugin }: PluginLoaderOptions): Promise<readonly LoadedVesperPlugin[]> {
  const loaded: LoadedVesperPlugin[] = [];
  const names = new Set<string>();
  const api: VesperPluginLoaderApi = {
    registerPlugin(plugin) {
      assertVesperPlugin(plugin);
      assertPluginNameAvailable(plugin.name, names, "loaded");
    }
  };

  for (const plugin of plugins) {
    assertVesperPlugin(plugin);

    if (!validatePlugin(plugin)) {
      throw new Error(`Invalid plugin: ${plugin.name}`);
    }

    assertPluginNameAvailable(plugin.name, names, "loaded");

    await plugin.init(api);
    names.add(plugin.name);
    loaded.push({ name: plugin.name, plugin });
  }

  return loaded;
}
