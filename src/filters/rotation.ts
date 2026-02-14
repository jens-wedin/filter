import { FilterFunction } from './types';
import { RotationParams } from '../types';

export const rotationFilter: FilterFunction = (
  imageData: ImageData,
  params: RotationParams,
  _ctx: CanvasRenderingContext2D
): ImageData => {
  const { width, height } = imageData;
  const degrees = params.degrees % 360;
  const radians = (degrees * Math.PI) / 180;

  // Calculate new canvas dimensions after rotation
  const cos = Math.abs(Math.cos(radians));
  const sin = Math.abs(Math.sin(radians));
  const newWidth = Math.floor(width * cos + height * sin);
  const newHeight = Math.floor(width * sin + height * cos);

  // Create temporary canvas for rotation
  const tempCanvas = document.createElement('canvas');
  tempCanvas.width = newWidth;
  tempCanvas.height = newHeight;
  const tempCtx = tempCanvas.getContext('2d')!;

  // Put original image data on a temporary source canvas
  const sourceCanvas = document.createElement('canvas');
  sourceCanvas.width = width;
  sourceCanvas.height = height;
  const sourceCtx = sourceCanvas.getContext('2d')!;
  sourceCtx.putImageData(imageData, 0, 0);

  // Apply rotation
  tempCtx.translate(newWidth / 2, newHeight / 2);
  tempCtx.rotate(radians);
  tempCtx.drawImage(sourceCanvas, -width / 2, -height / 2);

  // Return rotated image data
  return tempCtx.getImageData(0, 0, newWidth, newHeight);
};
