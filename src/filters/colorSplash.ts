import { FilterFunction } from './types';
import { ColorSplashParams } from '../types';

export const colorSplashFilter: FilterFunction = (
  imageData: ImageData,
  params: ColorSplashParams,
  _ctx: CanvasRenderingContext2D
): ImageData => {
  const { width, height, data } = imageData;
  const output = new ImageData(width, height);

  const targetHue = params.hueTarget; // 0-360
  const hueRange = params.hueRange; // 0-180
  const satThreshold = params.saturationThreshold / 100; // Convert to 0-1

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const a = data[i + 3];

    // Convert RGB to HSL
    const hsl = rgbToHsl(r, g, b);

    // Check if this pixel's hue is within range of target
    const hueDiff = Math.abs(hsl.h - targetHue);
    const normalizedDiff = Math.min(hueDiff, 360 - hueDiff); // Handle wraparound

    const inRange = normalizedDiff <= hueRange && hsl.s >= satThreshold;

    if (inRange) {
      // Keep color
      output.data[i] = r;
      output.data[i + 1] = g;
      output.data[i + 2] = b;
      output.data[i + 3] = a;
    } else {
      // Convert to grayscale (luminosity method)
      const gray = Math.round(0.299 * r + 0.587 * g + 0.114 * b);
      output.data[i] = gray;
      output.data[i + 1] = gray;
      output.data[i + 2] = gray;
      output.data[i + 3] = a;
    }
  }

  return output;
};

function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const diff = max - min;

  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (diff !== 0) {
    s = l > 0.5 ? diff / (2 - max - min) : diff / (max + min);

    switch (max) {
      case r:
        h = ((g - b) / diff + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / diff + 2) / 6;
        break;
      case b:
        h = ((r - g) / diff + 4) / 6;
        break;
    }
  }

  return { h: h * 360, s, l };
}
