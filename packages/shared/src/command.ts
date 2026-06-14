export interface Command<TContext = unknown> {
  name: string;
  execute(context: TContext): Promise<TContext> | TContext;
}

export class CommandChain<TContext = unknown> {
  private readonly commands: Command<TContext>[] = [];

  chain(command: Command<TContext>): this {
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
