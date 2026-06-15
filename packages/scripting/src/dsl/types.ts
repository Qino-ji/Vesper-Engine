import type { TransitionOptions } from "@vesper/shared";

export interface ChoiceOption {
  id: string;
  text: string;
}

export interface SceneCommandOptions {
  transition?: string;
  transitionOptions?: TransitionOptions;
}

export interface SayCommandOptions {
  emotion?: string;
  waitForInput?: boolean;
  speed?: number;
}

export interface BackgroundCommand {
  type: "bg";
  assetId: string;
  options?: SceneCommandOptions;
}

export interface ShowCommand {
  type: "show";
  character: string;
  emotion?: string;
  options?: SceneCommandOptions;
}

export interface SayCommand {
  type: "say";
  character: string;
  text: string;
  emotion?: string;
  options?: SayCommandOptions;
}

export interface HideCommand {
  type: "hide";
  character?: string;
  options?: SceneCommandOptions;
}

export interface TransitionCommand {
  type: "transition";
  name: string;
  options?: TransitionOptions;
}

export interface WaitCommand {
  type: "wait";
  duration: number;
}

export interface MenuCommand {
  type: "menu";
  prompt?: string;
  choices: readonly ChoiceOption[];
}

export interface LabelCommand {
  type: "label";
  name: string;
}

export interface JumpCommand {
  type: "jump";
  label: string;
}

export interface StopCommand {
  type: "stop";
}

export type ScriptCommand =
  | BackgroundCommand
  | ShowCommand
  | SayCommand
  | HideCommand
  | TransitionCommand
  | WaitCommand
  | MenuCommand
  | LabelCommand
  | JumpCommand
  | StopCommand;

export interface Script {
  commands: readonly ScriptCommand[];
}

export interface ScriptRuntime {
  bg(assetId: string, options?: SceneCommandOptions): Promise<void>;
  show(character: string, emotion?: string, options?: SceneCommandOptions): Promise<void>;
  say(character: string, text: string, options?: SayCommandOptions): Promise<void>;
  hide(character?: string, options?: SceneCommandOptions): Promise<void>;
  transition(name: string, options?: TransitionOptions): Promise<void>;
  wait(duration: number): Promise<void>;
  menu(prompt: string | undefined, choices: readonly ChoiceOption[]): Promise<string>;
  jump(label: string): Promise<void>;
  stop(): Promise<void>;
}

export function isNonNegativeFiniteDuration(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}
