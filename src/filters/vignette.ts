import { FilterFunction } from './types';
import { VignetteParams } from '../types';

export const vignetteFilter: FilterFunction = (
  imageData: ImageData,
  params: VignetteParams,
  _ctx: CanvasRenderingContext2D
): ImageData => {
  const { width, height, data } = imageData;
  const output = new ImageData(width, height);

  // Normalize parameters to 0-1 range
  const intensity = Math.max(0, Math.min(100, params.intensity)) / 100;
  const radius = Math.max(0, Math.min(100, params.radius)) / 100;
  const softness = Math.max(0, Math.min(100, params.softness)) / 100;

  // Calculate center point
  const centerX = width / 2;
  const centerY = height / 2;

  // Calculate max distance from center to corner (diagonal)
  const maxDist = Math.sqrt(centerX * centerX + centerY * centerY);

  // Vignette starts at this distance from center
  const vignetteStart = maxDist * radius;

  // Softness determines how quickly the vignette transitions
  // Higher softness = more gradual transition
  const falloff = softness * maxDist;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;

      // Calculate distance from center
      const dx = x - centerX;
      const dy = y - centerY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      // Calculate vignette amount (0 = no darkening, 1 = full darkening)
      let vignetteAmount = 0;

      if (distance > vignetteStart) {
        // Distance beyond the radius start point
        const beyondStart = distance - vignetteStart;

        // Apply smooth falloff
        if (falloff > 0) {
          vignetteAmount = Math.min(1, beyondStart / falloff);
        } else {
          vignetteAmount = 1;
        }

        // Apply intensity
        vignetteAmount *= intensity;

        // Smooth curve for more natural look (ease-in-out)
        vignetteAmount = vignetteAmount * vignetteAmount * (3 - 2 * vignetteAmount);
      }

      // Apply vignette by darkening the pixel
      const darkenFactor = 1 - vignetteAmount;

      output.data[idx] = data[idx] * darkenFactor;         // R
      output.data[idx + 1] = data[idx + 1] * darkenFactor; // G
      output.data[idx + 2] = data[idx + 2] * darkenFactor; // B
      output.data[idx + 3] = data[idx + 3];                 // A (unchanged)
    }
  }

  return output;
};
