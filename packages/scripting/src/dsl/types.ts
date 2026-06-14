export interface BackgroundCommand {
  type: "bg";
  assetId: string;
}

export interface ShowCommand {
  type: "show";
  character: string;
  emotion?: string;
}

export interface SayCommand {
  type: "say";
  character: string;
  text: string;
  emotion?: string;
}

export type ScriptCommand = BackgroundCommand | ShowCommand | SayCommand;

export interface Script {
  commands: readonly ScriptCommand[];
}
