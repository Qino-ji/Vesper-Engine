import { builtInTransitions } from "@vesper/renderer";
import type { VesperPlugin } from "@vesper/shared";

const plugin: VesperPlugin = {
  name: "VesperDefault",
  async init(api) {
    for (const [name, executor] of Object.entries(builtInTransitions)) {
      api.registerTransition?.(name, executor);
    }
  }
};

export default plugin;
