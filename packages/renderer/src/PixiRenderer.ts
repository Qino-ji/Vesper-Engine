import type { Application, ApplicationOptions, RendererPreference } from "pixi.js";

export interface PixiRendererOptions extends Partial<Omit<ApplicationOptions, "preference">> {
  width?: number;
  height?: number;
  preference?: RendererPreference | RendererPreference[];
}

export class PixiRenderer {
  private constructor(private readonly application: Application) {}

  static async create(options: PixiRendererOptions = {}): Promise<PixiRenderer> {
    const { Application } = await import("pixi.js");
    const application = new Application();

    await application.init({
      ...options,
      width: options.width ?? 1280,
      height: options.height ?? 720,
      antialias: options.antialias ?? false,
      autoDensity: options.autoDensity ?? true,
      backgroundAlpha: options.backgroundAlpha ?? 0,
      resolution: options.resolution ?? 1,
      powerPreference: options.powerPreference,
      preference: options.preference ?? "webgl"
    });

    return new PixiRenderer(application);
  }

  get canvas(): HTMLCanvasElement {
    return this.application.canvas;
  }

  get applicationInstance(): Application {
    return this.application;
  }

  resize(width: number, height: number): void {
    this.application.renderer.resize(width, height);
  }

  async destroy(): Promise<void> {
    this.application.destroy();
  }
}
