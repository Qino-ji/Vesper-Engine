import { assertCommand, CommandChain, type Command } from "@vesper/shared";

export class CommandBus<TContext = unknown> {
  private readonly commands = new Map<string, Command<TContext>>();

  register(command: Command<TContext>): this {
    assertCommand(command);

    if (this.commands.has(command.name)) {
      throw new Error(`Command already registered: ${command.name}`);
    }

    this.commands.set(command.name, command);
    return this;
  }

  has(name: string): boolean {
    return this.commands.has(name);
  }

  unregister(name: string): boolean {
    return this.commands.delete(name);
  }

  all(): readonly [string, Command<TContext>][] {
    return [...this.commands.entries()];
  }

  createChain(...names: string[]): CommandChain<TContext> {
    const chain = new CommandChain<TContext>();

    for (const name of names) {
      const command = this.commands.get(name);

      if (!command) {
        throw new Error(`Command not registered: ${name}`);
      }

      chain.chain(command);
    }

    return chain;
  }

  async execute(name: string, context: TContext): Promise<TContext> {
    const command = this.commands.get(name);

    if (!command) {
      throw new Error(`Command not registered: ${name}`);
    }

    return command.execute(context);
  }
}
