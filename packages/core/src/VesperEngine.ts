import { registry, type AssetRecord, type AssetRegistry } from "@vesper/assets";
import { TransitionRegistry, type TransitionExecutor } from "@vesper/renderer";
import type { Command, VesperPlugin } from "@vesper/shared";
import { CommandBus } from "./commands/CommandBus";

export interface VesperEngineOptions {
  assetRegistry?: AssetRegistry;
}

export class VesperEngine {
  readonly assets: AssetRegistry;
  readonly commands: CommandBus<unknown>;
  readonly transitions: TransitionRegistry;

  constructor(options: VesperEngineOptions = {}) {
    this.assets = options.assetRegistry ?? registry;
    this.commands = new CommandBus<unknown>();
    this.transitions = new TransitionRegistry();
  }

  async use(plugin: VesperPlugin): Promise<void> {
    await plugin.init({
      registerAsset: (asset: AssetRecord) => this.assets.register(asset),
      registerCommand: (command: Command<unknown>) => {
        this.commands.register(command);
      },
      registerTransition: (name: string, executor: TransitionExecutor) => {
        this.transitions.register(name, executor);
      }
    });
  }
}
