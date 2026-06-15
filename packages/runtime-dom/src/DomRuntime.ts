import type { AssetRegistry, AssetRecord } from "@vesper/assets";
import type { TransitionRegistry } from "@vesper/renderer";
import {
  type ChoiceOption,
  type SayCommandOptions,
  type SceneCommandOptions,
  type ScriptRuntime
} from "@vesper/scripting";
import type { TransitionOptions } from "@vesper/shared";

export interface DomRuntimeOptions {
  target: HTMLElement;
  assetRegistry: AssetRegistry;
  transitionRegistry?: TransitionRegistry;
}

export class DomRuntime implements ScriptRuntime {
  private readonly background: HTMLDivElement;
  private readonly charactersLayer: HTMLDivElement;
  private readonly dialogue: HTMLDivElement;
  private readonly speaker: HTMLDivElement;
  private readonly text: HTMLDivElement;
  private readonly choices: HTMLDivElement;
  private readonly characters = new Map<string, HTMLDivElement>();

  constructor(private readonly options: DomRuntimeOptions) {
    this.options.target.replaceChildren();
    this.options.target.className = "vesper-runtime";

    this.background = this.createDiv("vesper-runtime__background");
    this.charactersLayer = this.createDiv("vesper-runtime__characters");
    this.dialogue = this.createDiv("vesper-runtime__dialogue");
    this.speaker = this.createDiv("vesper-runtime__speaker");
    this.text = this.createDiv("vesper-runtime__text");
    this.choices = this.createDiv("vesper-runtime__choices");

    this.dialogue.append(this.speaker, this.text, this.choices);
    this.options.target.append(this.background, this.charactersLayer, this.dialogue);
  }

  async bg(assetId: string, options?: SceneCommandOptions): Promise<void> {
    const asset = this.options.assetRegistry.get(assetId);
    this.applyAssetStyle(this.background, asset);
    await this.applyTransition(this.background, options);
  }

  async show(character: string, emotion?: string, options?: SceneCommandOptions): Promise<void> {
    const layer = this.getOrCreateCharacterLayer(character);
    const asset = this.resolveCharacterAsset(character, emotion);

    layer.dataset.emotion = emotion ?? "";
    layer.setAttribute("aria-label", emotion ? `${character} ${emotion}` : character);
    this.applyAssetStyle(layer, asset);

    if (!layer.isConnected) {
      this.charactersLayer.append(layer);
    }

    await this.applyTransition(layer, options);
  }

  async say(character: string, text: string, options?: SayCommandOptions): Promise<void> {
    this.speaker.textContent = character;
    this.text.textContent = text;
    this.speaker.dataset.emotion = options?.emotion ?? "";
  }

  async hide(character = "", options?: SceneCommandOptions): Promise<void> {
    const layer = character ? this.characters.get(character) : undefined;

    if (!layer) {
      return;
    }

    await this.applyTransition(layer, options);
    layer.remove();
    this.characters.delete(character);
  }

  async transition(name: string, options?: TransitionOptions): Promise<void> {
    await this.applyTransition(this.options.target, { transition: name, transitionOptions: options });
  }

  async wait(duration: number): Promise<void> {
    await new Promise<void>((resolve) => window.setTimeout(resolve, duration));
  }

  async menu(prompt: string | undefined, choices: readonly ChoiceOption[]): Promise<string> {
    this.choices.replaceChildren();

    if (prompt) {
      this.choices.dataset.prompt = prompt;
    }

    return new Promise<string>((resolve) => {
      for (const choice of choices) {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = choice.text;
        button.addEventListener("click", () => resolve(choice.id), { once: true });
        this.choices.append(button);
      }
    });
  }

  async jump(): Promise<void> {
    return;
  }

  async stop(): Promise<void> {
    return;
  }

  destroy(): void {
    this.options.target.replaceChildren();
    this.characters.clear();
  }

  private createDiv(className: string): HTMLDivElement {
    const element = document.createElement("div");
    element.className = className;
    return element;
  }

  private getOrCreateCharacterLayer(character: string): HTMLDivElement {
    const existing = this.characters.get(character);

    if (existing) {
      return existing;
    }

    const layer = this.createDiv("vesper-runtime__character");
    layer.textContent = character;
    this.characters.set(character, layer);
    return layer;
  }

  private resolveCharacterAsset(character: string, emotion?: string): AssetRecord {
    const emotionAssetId = emotion ? `${character}-${emotion}` : character;
    return this.options.assetRegistry.has(emotionAssetId)
      ? this.options.assetRegistry.get(emotionAssetId)
      : this.options.assetRegistry.get(character);
  }

  private applyAssetStyle(element: HTMLElement, asset: AssetRecord): void {
    element.style.backgroundImage = "";
    element.style.background = "";

    if (asset.type === "css") {
      element.style.background = asset.src;
      return;
    }

    element.style.backgroundImage = `url("${asset.src}")`;
    element.style.backgroundSize = "cover";
    element.style.backgroundPosition = "center";
  }

  private async applyTransition(element: HTMLElement, options?: SceneCommandOptions): Promise<void> {
    const name = options?.transition;

    if (!name || !this.options.transitionRegistry?.has(name)) {
      return;
    }

    await this.options.transitionRegistry.execute(name, element, options.transitionOptions);
  }
}

export function createDomRuntime(options: DomRuntimeOptions): DomRuntime {
  return new DomRuntime(options);
}
