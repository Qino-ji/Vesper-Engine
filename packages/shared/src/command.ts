export interface Command<TContext = unknown> {
  name: string;
  execute(context: TContext): Promise<TContext> | TContext;
}

export class CommandValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CommandValidationError";
  }
}

export function assertCommand(command: Command<unknown>): void {
  if (typeof command.name !== "string" || command.name.trim().length === 0) {
    throw new CommandValidationError("Command name is required");
  }

  if (typeof command.execute !== "function") {
    throw new CommandValidationError("Command executor is required");
  }
}

export class CommandChain<TContext = unknown> {
  private readonly commands: Command<TContext>[] = [];

  chain(command: Command<TContext>): this {
    assertCommand(command);
    this.commands.push(command);
    return this;
  }

  async run(context: TContext): Promise<TContext> {
    let nextContext = context;

    for (const command of this.commands) {
      nextContext = await command.execute(nextContext);
    }

    return nextContext;
  }
}
