import { FilterFunction } from './types';
import { DitherParams } from '../types';

export const ditherFilter: FilterFunction = (
  imageData: ImageData,
  params: DitherParams,
  _ctx: CanvasRenderingContext2D
): ImageData => {
  const { width, height, data } = imageData;
  const output = new ImageData(width, height);
  output.data.set(data);

  const levels = Math.max(2, Math.min(256, params.levels));
  const step = 255 / (levels - 1);

  // Floyd-Steinberg dithering
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;

      // Quantize each color channel
      for (let c = 0; c < 3; c++) {
        const oldPixel = output.data[idx + c];
        const newPixel = Math.round(oldPixel / step) * step;
        output.data[idx + c] = newPixel;

        const error = oldPixel - newPixel;

        // Distribute error to neighboring pixels
        // Right pixel: 7/16 of error
        if (x + 1 < width) {
          const rightIdx = (y * width + (x + 1)) * 4;
          output.data[rightIdx + c] = clamp(output.data[rightIdx + c] + error * 7 / 16);
        }

        // Bottom-left pixel: 3/16 of error
        if (y + 1 < height && x - 1 >= 0) {
          const blIdx = ((y + 1) * width + (x - 1)) * 4;
          output.data[blIdx + c] = clamp(output.data[blIdx + c] + error * 3 / 16);
        }

        // Bottom pixel: 5/16 of error
        if (y + 1 < height) {
          const bottomIdx = ((y + 1) * width + x) * 4;
          output.data[bottomIdx + c] = clamp(output.data[bottomIdx + c] + error * 5 / 16);
        }

        // Bottom-right pixel: 1/16 of error
        if (y + 1 < height && x + 1 < width) {
          const brIdx = ((y + 1) * width + (x + 1)) * 4;
          output.data[brIdx + c] = clamp(output.data[brIdx + c] + error * 1 / 16);
        }
      }
    }
  }

  return output;
};

function clamp(value: number): number {
  return Math.max(0, Math.min(255, value));
}
