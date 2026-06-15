import { registry, type AssetRecord, type AssetRegistry } from "@vesper/assets";
import { TransitionRegistry } from "@vesper/renderer";
import { ScriptExecutor, type Script, type ScriptRuntime } from "@vesper/scripting";
import { assertPluginNameAvailable, assertVesperPlugin, type Command, type TransitionExecutor, type TransitionOptions, type VesperPlugin } from "@vesper/shared";
import { CommandBus } from "./commands/CommandBus";

export type VesperEngineRuntime = ScriptRuntime;

export interface VesperEngineOptions {
  assetRegistry?: AssetRegistry;
  runtime?: VesperEngineRuntime;
}

export class VesperEngine {
  readonly assets: AssetRegistry;
  readonly commands: CommandBus<unknown>;
  readonly transitions: TransitionRegistry;

  private readonly runtime?: VesperEngineRuntime;
  private readonly pluginNames = new Set<string>();

  constructor(options: VesperEngineOptions = {}) {
    this.assets = options.assetRegistry ?? registry;
    this.commands = new CommandBus<unknown>();
    this.transitions = new TransitionRegistry();
    this.runtime = options.runtime;
  }

  async use(plugin: VesperPlugin): Promise<void> {
    assertVesperPlugin(plugin);
    assertPluginNameAvailable(plugin.name, this.pluginNames, "registered");

    const assetsBefore = new Set(this.assets.all().map((asset) => asset.id));
    const commandsBefore = new Set(this.commands.all().map(([name]) => name));
    const transitionsBefore = new Set([...this.transitions.all()].map(([name]) => name));

    try {
      await plugin.init({
        registerAsset: (asset: AssetRecord) => this.assets.register(asset),
        registerCommand: (command: Command<unknown>) => {
          this.commands.register(command);
        },
        registerTransition: (name: string, executor: TransitionExecutor) => {
          this.transitions.register(name, executor);
        }
      });
    } catch (error) {
      this.rollbackPluginRegistration({ assetsBefore, commandsBefore, transitionsBefore });
      throw error;
    }

    this.pluginNames.add(plugin.name);
  }

  async executeScript(script: Script): Promise<void> {
    await new ScriptExecutor(this.createScriptRuntime()).execute(script);
  }

  async bg(assetId: string, options: { transition?: string; transitionOptions?: TransitionOptions } = {}): Promise<void> {
    this.assets.get(assetId);
    await this.requireRuntime().bg(assetId, options);
  }

  async show(character: string, emotion?: string, options: { transition?: string; transitionOptions?: TransitionOptions } = {}): Promise<void> {
    await this.requireRuntime().show(character, emotion, options);
  }

  async say(character: string, text: string, options: { emotion?: string; waitForInput?: boolean; speed?: number } = {}): Promise<void> {
    await this.requireRuntime().say(character, text, options);
  }

  async hide(character?: string, options: { transition?: string; transitionOptions?: TransitionOptions } = {}): Promise<void> {
    await this.requireRuntime().hide(character, options);
  }

  async transition(name: string, options?: TransitionOptions): Promise<void> {
    await this.transitions.execute(name, this.resolveTransitionElement(), options);
  }

  private createScriptRuntime(): ScriptRuntime {
    return {
      bg: (assetId, options) => this.bg(assetId, options),
      show: (character, emotion, options) => this.show(character, emotion, options),
      say: (character, text, options) => this.say(character, text, options),
      hide: (character, options) => this.hide(character, options),
      transition: (name, options) => this.transition(name, options),
      wait: (duration) => this.requireRuntime().wait(duration),
      menu: (prompt, choices) => this.requireRuntime().menu(prompt, choices),
      jump: (label) => this.requireRuntime().jump(label),
      stop: () => this.requireRuntime().stop()
    };
  }

  private rollbackPluginRegistration(snapshot: {
    assetsBefore: ReadonlySet<string>;
    commandsBefore: ReadonlySet<string>;
    transitionsBefore: ReadonlySet<string>;
  }): void {
    for (const asset of this.assets.all()) {
      if (!snapshot.assetsBefore.has(asset.id)) {
        this.assets.unregister(asset.id);
      }
    }

    for (const [name] of this.commands.all()) {
      if (!snapshot.commandsBefore.has(name)) {
        this.commands.unregister(name);
      }
    }

    for (const [name] of this.transitions.all()) {
      if (!snapshot.transitionsBefore.has(name)) {
        this.transitions.unregister(name);
      }
    }
  }

  private resolveTransitionElement(): HTMLElement {
    const documentRef = globalThis.document;

    if (!documentRef?.body) {
      throw new Error("Transition target is not available");
    }

    return documentRef.body;
  }

  private requireRuntime(): VesperEngineRuntime {
    if (!this.runtime) {
      throw new Error("Vesper runtime is not configured");
    }

    return this.runtime;
  }
}
