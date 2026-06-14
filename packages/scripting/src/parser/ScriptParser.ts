import type { Script, ScriptCommand } from "../dsl/types";

export class ScriptParser {
  parse(commands: readonly ScriptCommand[]): Script {
    return {
      commands: [...commands]
    };
  }
}
