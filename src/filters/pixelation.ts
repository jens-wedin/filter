import { FilterFunction } from './types';
import { PixelationParams } from '../types';

export const pixelationFilter: FilterFunction = (
  imageData: ImageData,
  params: PixelationParams,
  _ctx: CanvasRenderingContext2D
): ImageData => {
  const { width, height, data } = imageData;
  const blockSize = Math.max(1, Math.min(50, Math.floor(params.blockSize)));
  const output = new ImageData(width, height);

  // Copy original data
  output.data.set(data);

  for (let y = 0; y < height; y += blockSize) {
    for (let x = 0; x < width; x += blockSize) {
      // Sample center pixel of block
      const centerX = Math.min(Math.floor(x + blockSize / 2), width - 1);
      const centerY = Math.min(Math.floor(y + blockSize / 2), height - 1);
      const centerIdx = (centerY * width + centerX) * 4;

      const r = data[centerIdx];
      const g = data[centerIdx + 1];
      const b = data[centerIdx + 2];
      const a = data[centerIdx + 3];

      // Fill entire block with center color
      for (let by = y; by < Math.min(y + blockSize, height); by++) {
        for (let bx = x; bx < Math.min(x + blockSize, width); bx++) {
          const idx = (by * width + bx) * 4;
          output.data[idx] = r;
          output.data[idx + 1] = g;
          output.data[idx + 2] = b;
          output.data[idx + 3] = a;
        }
      }
    }
  }

  return output;
};
