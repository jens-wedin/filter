import { FilterLayer } from '../types';
import { FILTER_CONFIGS } from '../filters';

/**
 * Create a new canvas element with specified dimensions
 */
export function createCanvas(width: number, height: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

/**
 * Progress callback for filter pipeline
 */
export type ProgressCallback = (current: number, total: number, filterName: string) => void;

/**
 * Apply the filter pipeline to an image with given layers
 * Returns a canvas with the processed result
 */
export function applyFilterPipeline(
  sourceImage: HTMLImageElement,
  layers: FilterLayer[]
): HTMLCanvasElement {
  // Create initial canvas with source image
  let canvas = createCanvas(sourceImage.width, sourceImage.height);
  let ctx = canvas.getContext('2d')!;
  ctx.drawImage(sourceImage, 0, 0);

  // Get enabled layers sorted by order
  const enabledLayers = layers
    .filter((layer) => layer.enabled)
    .sort((a, b) => a.order - b.order);

  // Apply each filter in sequence
  for (const layer of enabledLayers) {
    const filterConfig = FILTER_CONFIGS[layer.type];
    if (!filterConfig) continue;

    // Get current image data
    let imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

    // Apply filter
    const filteredData = filterConfig.filterFunction(imageData, layer.params, ctx);

    // Check if dimensions changed (e.g., rotation)
    if (filteredData.width !== canvas.width || filteredData.height !== canvas.height) {
      // Create new canvas with new dimensions
      canvas = createCanvas(filteredData.width, filteredData.height);
      ctx = canvas.getContext('2d')!;
    }

    // Put filtered data back
    ctx.putImageData(filteredData, 0, 0);
  }

  return canvas;
}

/**
 * Apply the filter pipeline asynchronously with progress updates
 * Returns a promise that resolves to a canvas with the processed result
 */
export async function applyFilterPipelineAsync(
  sourceImage: HTMLImageElement,
  layers: FilterLayer[],
  onProgress?: ProgressCallback
): Promise<HTMLCanvasElement> {
  // Create initial canvas with source image
  let canvas = createCanvas(sourceImage.width, sourceImage.height);
  let ctx = canvas.getContext('2d')!;
  ctx.drawImage(sourceImage, 0, 0);

  // Get enabled layers sorted by order
  const enabledLayers = layers
    .filter((layer) => layer.enabled)
    .sort((a, b) => a.order - b.order);

  const totalFilters = enabledLayers.length;

  // Apply each filter in sequence
  for (let i = 0; i < enabledLayers.length; i++) {
    const layer = enabledLayers[i];
    const filterConfig = FILTER_CONFIGS[layer.type];
    if (!filterConfig) continue;

    // Report progress
    if (onProgress) {
      onProgress(i, totalFilters, filterConfig.name);
    }

    // Yield to browser to keep UI responsive
    await new Promise(resolve => setTimeout(resolve, 0));

    // Get current image data
    let imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

    // Apply filter
    const filteredData = filterConfig.filterFunction(imageData, layer.params, ctx);

    // Check if dimensions changed (e.g., rotation)
    if (filteredData.width !== canvas.width || filteredData.height !== canvas.height) {
      // Create new canvas with new dimensions
      canvas = createCanvas(filteredData.width, filteredData.height);
      ctx = canvas.getContext('2d')!;
    }

    // Put filtered data back
    ctx.putImageData(filteredData, 0, 0);
  }

  // Report completion
  if (onProgress) {
    onProgress(totalFilters, totalFilters, 'Complete');
  }

  return canvas;
}

/**
 * Clamp a value between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
