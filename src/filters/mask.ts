import { FilterFunction } from './types';
import { MaskParams } from '../types';

export const maskFilter: FilterFunction = (
  imageData: ImageData,
  params: MaskParams,
  _ctx: CanvasRenderingContext2D
): ImageData => {
  const { width, height, data } = imageData;
  const output = new ImageData(width, height);
  output.data.set(data);

  const { shape, x, y, width: maskWidth, height: maskHeight, invert } = params;

  for (let py = 0; py < height; py++) {
    for (let px = 0; px < width; px++) {
      let isInMask = false;

      if (shape === 'circle') {
        // Circle mask: check if point is within circle
        const centerX = x + maskWidth / 2;
        const centerY = y + maskHeight / 2;
        const radiusX = maskWidth / 2;
        const radiusY = maskHeight / 2;

        const dx = (px - centerX) / radiusX;
        const dy = (py - centerY) / radiusY;
        isInMask = dx * dx + dy * dy <= 1;
      } else {
        // Rectangle mask
        isInMask = px >= x && px <= x + maskWidth && py >= y && py <= y + maskHeight;
      }

      // Apply mask (set alpha to 0 for pixels outside/inside mask based on invert)
      const shouldBeTransparent = invert ? isInMask : !isInMask;
      if (shouldBeTransparent) {
        const idx = (py * width + px) * 4;
        output.data[idx + 3] = 0; // Set alpha to 0
      }
    }
  }

  return output;
};
