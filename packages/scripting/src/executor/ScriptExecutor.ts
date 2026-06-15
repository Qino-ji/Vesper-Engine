import { isNonNegativeFiniteDuration, type Script, type ScriptCommand, type ScriptRuntime } from "../dsl/types";

export class ScriptExecutionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ScriptExecutionError";
  }
}

export class ScriptExecutor {
  constructor(private readonly runtime: ScriptRuntime) {}

  async execute(script: Script): Promise<void> {
    const labels = this.collectLabels(script.commands);
    let index = 0;

    while (index < script.commands.length) {
      const command = script.commands[index];

      switch (command.type) {
        case "bg":
          await this.runtime.bg(command.assetId, command.options);
          index += 1;
          break;
        case "show":
          await this.runtime.show(command.character, command.emotion, command.options);
          index += 1;
          break;
        case "say":
          await this.runtime.say(command.character, command.text, this.mergeSayOptions(command));
          index += 1;
          break;
        case "hide":
          await this.runtime.hide(command.character, command.options);
          index += 1;
          break;
        case "transition":
          await this.runtime.transition(command.name, command.options);
          index += 1;
          break;
        case "wait":
          this.requireDuration(command.duration, index);
          await this.runtime.wait(command.duration);
          index += 1;
          break;
        case "menu":
          await this.runtime.menu(command.prompt, command.choices);
          index += 1;
          break;
        case "label":
          index += 1;
          break;
        case "jump":
          await this.runtime.jump(command.label);
          const target = labels.get(command.label);

          if (target === undefined) {
            throw new ScriptExecutionError(`Jump label not found: ${command.label}`);
          }

          index = target;
          break;
        case "stop":
          await this.runtime.stop();
          return;
        default:
          this.throwUnknownCommand(command, index);
      }
    }
  }

  private collectLabels(commands: readonly ScriptCommand[]): Map<string, number> {
    const labels = new Map<string, number>();

    for (let index = 0; index < commands.length; index += 1) {
      const command = commands[index];

      if (command.type === "label") {
        labels.set(command.name, index);
      }
    }

    return labels;
  }

  private mergeSayOptions(command: Extract<ScriptCommand, { type: "say" }>) {
    if (!command.emotion || command.options?.emotion) {
      return command.options;
    }

    return {
      ...command.options,
      emotion: command.emotion
    };
  }

  private requireDuration(duration: number, index: number): void {
    if (!isNonNegativeFiniteDuration(duration)) {
      throw new ScriptExecutionError(`Wait duration at command ${index} must be a non-negative finite number`);
    }
  }

  private throwUnknownCommand(command: ScriptCommand, index: number): never {
    throw new ScriptExecutionError(`Unknown script command type at ${index}: ${String((command as { type?: unknown }).type)}`);
  }
}
