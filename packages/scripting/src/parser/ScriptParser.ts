import { isNonNegativeFiniteDuration, type ChoiceOption, type Script, type ScriptCommand } from "../dsl/types";

export class ScriptValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ScriptValidationError";
  }
}

export class ScriptParser {
  parse(commands: readonly ScriptCommand[]): Script {
    const normalized = commands.map((command, index) => this.parseCommand(command, index));

    return {
      commands: normalized
    };
  }

  private parseCommand(command: ScriptCommand, index: number): ScriptCommand {
    switch (command.type) {
      case "bg":
        this.requireString(command.assetId, "Background asset id", index);
        return { ...command, options: command.options };
      case "show":
        this.requireString(command.character, "Character id", index);
        return { ...command, options: command.options };
      case "say":
        this.requireString(command.character, "Character id", index);
        this.requireString(command.text, "Dialogue text", index);
        return { ...command, options: command.options };
      case "hide":
        return { ...command, options: command.options };
      case "transition":
        this.requireString(command.name, "Transition name", index);
        return { ...command, options: command.options };
      case "wait":
        this.requireDuration(command.duration, index);
        return command;
      case "menu":
        this.requireChoices(command.choices, index);
        return { ...command, choices: [...command.choices] };
      case "label":
        this.requireString(command.name, "Label name", index);
        return command;
      case "jump":
        this.requireString(command.label, "Jump label", index);
        return command;
      case "stop":
        return command;
      default:
        throw new ScriptValidationError(`Unknown script command type at ${index}: ${String((command as { type?: unknown }).type)}`);
    }
  }

  private requireString(value: unknown, field: string, index: number): void {
    if (typeof value !== "string" || value.trim().length === 0) {
      throw new ScriptValidationError(`${field} at command ${index} is required`);
    }
  }

  private requireDuration(duration: number, index: number): void {
    if (!isNonNegativeFiniteDuration(duration)) {
      throw new ScriptValidationError(`Wait duration at command ${index} must be a non-negative finite number`);
    }
  }

  private requireChoices(choices: readonly ChoiceOption[], index: number): void {
    if (!Array.isArray(choices) || choices.length === 0) {
      throw new ScriptValidationError(`Menu choices at command ${index} are required`);
    }

    for (const choice of choices) {
      this.requireString(choice.id, "Choice id", index);
      this.requireString(choice.text, "Choice text", index);
    }
  }
}
