import { FilterFunction } from './types';
import { ContrastParams } from '../types';

export const contrastFilter: FilterFunction = (
  imageData: ImageData,
  params: ContrastParams,
  _ctx: CanvasRenderingContext2D
): ImageData => {
  const { width, height, data } = imageData;
  const output = new ImageData(width, height);

  // Convert amount from -100..100 to contrast factor
  // Factor < 1 = decrease contrast, Factor > 1 = increase contrast
  const amount = Math.max(-100, Math.min(100, params.amount));
  const factor = (259 * (amount + 255)) / (255 * (259 - amount));

  for (let i = 0; i < data.length; i += 4) {
    // Apply contrast formula: newValue = factor * (oldValue - 128) + 128
    output.data[i] = clamp(factor * (data[i] - 128) + 128);     // R
    output.data[i + 1] = clamp(factor * (data[i + 1] - 128) + 128); // G
    output.data[i + 2] = clamp(factor * (data[i + 2] - 128) + 128); // B
    output.data[i + 3] = data[i + 3]; // A (unchanged)
  }

  return output;
};

function clamp(value: number): number {
  return Math.max(0, Math.min(255, value));
}
