import { FilterFunction } from './types';
import { BlackAndWhiteParams } from '../types';

export const blackAndWhiteFilter: FilterFunction = (
  imageData: ImageData,
  params: BlackAndWhiteParams,
  _ctx: CanvasRenderingContext2D
): ImageData => {
  const { width, height, data } = imageData;
  const output = new ImageData(width, height);

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const a = data[i + 3];

    let gray: number;

    switch (params.mode) {
      case 'grayscale':
        // Simple average
        gray = (r + g + b) / 3;
        break;

      case 'luminosity':
        // Weighted average based on human perception
        gray = 0.299 * r + 0.587 * g + 0.114 * b;
        break;

      case 'average':
        // Average of min and max
        gray = (Math.max(r, g, b) + Math.min(r, g, b)) / 2;
        break;

      case 'threshold':
        // Binary black or white based on threshold
        const tempGray = 0.299 * r + 0.587 * g + 0.114 * b;
        gray = tempGray >= params.threshold ? 255 : 0;
        break;

      default:
        gray = (r + g + b) / 3;
    }

    gray = Math.round(gray);

    output.data[i] = gray;
    output.data[i + 1] = gray;
    output.data[i + 2] = gray;
    output.data[i + 3] = a;
  }

  return output;
};
