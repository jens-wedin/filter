import { saveAs } from 'file-saver';

/**
 * Download a canvas as an image file
 */
export function downloadCanvas(
  canvas: HTMLCanvasElement,
  filename: string,
  format: 'png' | 'jpg' = 'png',
  quality: number = 0.92
): void {
  canvas.toBlob(
    (blob) => {
      if (blob) {
        saveAs(blob, filename);
      }
    },
    format === 'png' ? 'image/png' : 'image/jpeg',
    quality
  );
}

/**
 * Generate a filename with timestamp
 */
export function generateFilename(prefix: string = 'filtered-image', extension: string = 'png'): string {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
  return `${prefix}-${timestamp}.${extension}`;
}

/**
 * Sanitize filename by removing invalid characters
 */
export function sanitizeFilename(filename: string): string {
  return filename.replace(/[^a-z0-9.-]/gi, '_');
}
