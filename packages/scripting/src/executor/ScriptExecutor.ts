import type { Script } from "../dsl/types";

export interface ScriptRuntime {
  bg(assetId: string): Promise<void>;
  show(character: string, emotion?: string): Promise<void>;
  say(character: string, text: string, emotion?: string): Promise<void>;
}

export class ScriptExecutor {
  constructor(private readonly runtime: ScriptRuntime) {}

  async execute(script: Script): Promise<void> {
    for (const command of script.commands) {
      switch (command.type) {
        case "bg":
          await this.runtime.bg(command.assetId);
          break;
        case "show":
          await this.runtime.show(command.character, command.emotion);
          break;
        case "say":
          await this.runtime.say(command.character, command.text, command.emotion);
          break;
      }
    }
  }
}
