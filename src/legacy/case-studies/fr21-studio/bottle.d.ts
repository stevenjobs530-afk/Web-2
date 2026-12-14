export function createBottle(canvas: HTMLCanvasElement, context: WebGL2RenderingContext): {
  draw: (progress: number) => void;
  dispose: () => void;
};
