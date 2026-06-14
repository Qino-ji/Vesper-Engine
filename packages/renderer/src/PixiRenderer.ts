import type { Application } from "pixi.js";

export interface PixiRendererOptions {
  width?: number;
  height?: number;
}

export class PixiRenderer {
  private constructor(private readonly application: Application) {}

  static async create(options: PixiRendererOptions = {}): Promise<PixiRenderer> {
    const { Application } = await import("pixi.js");
    const width = options.width ?? 1280;
    const height = options.height ?? 720;
    const application = new Application();

    await application.init({
      resizeTo: {
        width,
        height
      },
      preference: "webgl"
    });

    return new PixiRenderer(application);
  }

  get canvas(): HTMLCanvasElement {
    return this.application.canvas;
  }

  async destroy(): Promise<void> {
    this.application.destroy();
  }
}
