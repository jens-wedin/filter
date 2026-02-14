import { FilterFunction } from './types';
import { LuminanceParams } from '../types';

export const luminanceFilter: FilterFunction = (
  imageData: ImageData,
  params: LuminanceParams,
  _ctx: CanvasRenderingContext2D
): ImageData => {
  const { width, height, data } = imageData;
  const output = new ImageData(width, height);

  // Brightness adjustment: -100 to 100
  const brightness = Math.max(-100, Math.min(100, params.brightness));
  // Convert to 0-255 range
  const adjustment = (brightness / 100) * 255;

  for (let i = 0; i < data.length; i += 4) {
    output.data[i] = clamp(data[i] + adjustment);     // R
    output.data[i + 1] = clamp(data[i + 1] + adjustment); // G
    output.data[i + 2] = clamp(data[i + 2] + adjustment); // B
    output.data[i + 3] = data[i + 3]; // A (unchanged)
  }

  return output;
};

function clamp(value: number): number {
  return Math.max(0, Math.min(255, value));
}
