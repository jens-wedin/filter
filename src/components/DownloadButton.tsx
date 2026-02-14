import { useState } from 'react';
import { useFilter } from '../context/FilterContext';
import { applyFilterPipelineAsync } from '../utils/canvas';
import { downloadCanvas, generateFilename } from '../utils/download';

export function DownloadButton() {
  const { state } = useFilter();
  const [format, setFormat] = useState<'png' | 'jpg'>('png');
  const [quality, setQuality] = useState(92);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState({ current: 0, total: 0, filterName: '' });

  const handleDownload = async () => {
    if (!state.sourceImage) return;

    setIsDownloading(true);
    setDownloadProgress({ current: 0, total: 0, filterName: '' });

    try {
      // Apply all filters with progress tracking
      const resultCanvas = await applyFilterPipelineAsync(
        state.sourceImage,
        state.layers,
        (current, total, filterName) => {
          setDownloadProgress({ current, total, filterName });
        }
      );

      // Generate filename
      const filename = generateFilename('filtered-image', format);

      // Download
      downloadCanvas(resultCanvas, filename, format, quality / 100);
    } catch (err) {
      console.error('Error downloading image:', err);
      alert('Failed to download image');
    } finally {
      setIsDownloading(false);
      setDownloadProgress({ current: 0, total: 0, filterName: '' });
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

      {isDownloading && downloadProgress.total > 0 && (
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-gray-600">
            <span>Processing: {downloadProgress.filterName}</span>
            <span>{downloadProgress.current}/{downloadProgress.total}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <div
              className="bg-green-600 h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${(downloadProgress.current / downloadProgress.total) * 100}%` }}
            ></div>
          </div>
        </div>
      )}

      <button
        onClick={handleDownload}
        disabled={isDisabled}
        className={`
          w-full py-2 px-4 rounded-md font-medium transition-colors
          ${
            isDisabled
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-green-600 text-white hover:bg-green-700'
          }
        `}
      >
        {isDownloading ? 'Processing...' : 'Download Image'}
      </button>
    </div>
  );
}
