import { createRequire } from "node:module";
import type { CliOptions } from "./types";

export async function createCli({ argv }: CliOptions): Promise<void> {
  const command = argv[0] ?? "help";

  switch (command) {
    case "version":
      await printVersion();
      return;
    case "help":
      printHelp();
      return;
    default:
      printHelp();
      process.exitCode = 1;
  }
}

async function printVersion(): Promise<void> {
  const requireFromHere = createRequire(import.meta.url);
  const pkg = requireFromHere("../../package.json") as { version?: string };
  console.log(pkg.version ?? "0.1.0");
}

function printHelp(): void {
  console.log(
    [
      "Vesper Engine",
      "",
      "Usage:",
      "  vesper help",
      "  vesper version",
      "",
      "Commands:",
      "  help     Show available commands",
      "  version  Show Vesper Engine version"
    ].join("\n")
  );
}
