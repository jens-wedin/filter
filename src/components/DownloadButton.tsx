import { useState } from 'react';
import { useFilter } from '../context/FilterContext';
import { applyFilterPipeline } from '../utils/canvas';
import { downloadCanvas, generateFilename } from '../utils/download';

export function DownloadButton() {
  const { state } = useFilter();
  const [format, setFormat] = useState<'png' | 'jpg'>('png');
  const [quality, setQuality] = useState(92);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    if (!state.sourceImage) return;

    setIsDownloading(true);

    try {
      // Apply all filters
      const resultCanvas = applyFilterPipeline(state.sourceImage, state.layers);

      // Generate filename
      const filename = generateFilename('filtered-image', format);

      // Download
      downloadCanvas(resultCanvas, filename, format, quality / 100);
    } catch (err) {
      console.error('Error downloading image:', err);
      alert('Failed to download image');
    } finally {
      setIsDownloading(false);
    }
  };

  const isDisabled = !state.sourceImage || isDownloading;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-4">
      <h3 className="font-semibold text-gray-900">Export</h3>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Format
        </label>
        <div className="flex space-x-4">
          <label className="flex items-center">
            <input
              type="radio"
              value="png"
              checked={format === 'png'}
              onChange={(e) => setFormat(e.target.value as 'png')}
              className="mr-2"
            />
            <span className="text-sm">PNG</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              value="jpg"
              checked={format === 'jpg'}
              onChange={(e) => setFormat(e.target.value as 'jpg')}
              className="mr-2"
            />
            <span className="text-sm">JPG</span>
          </label>
        </div>
      </div>

      {format === 'jpg' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Quality: {quality}%
          </label>
          <input
            type="range"
            min="10"
            max="100"
            step="5"
            value={quality}
            onChange={(e) => setQuality(Number(e.target.value))}
            className="w-full"
          />
        </div>
      )}

      <button
        onClick={handleDownload}
        disabled={isDisabled}
        className={`
          w-full py-2 px-4 rounded-md font-medium
          ${
            isDisabled
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-green-600 text-white hover:bg-green-700'
          }
        `}
      >
        {isDownloading ? 'Downloading...' : 'Download Image'}
      </button>
    </div>
  );
}
