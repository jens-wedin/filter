import { useEffect, useRef, useState } from 'react';
import { useFilter } from '../context/FilterContext';
import { applyFilterPipelineAsync } from '../utils/canvas';

export function PreviewCanvas() {
  const { state } = useFilter();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [progress, setProgress] = useState({ current: 0, total: 0, filterName: '' });

  useEffect(() => {
    if (!state.sourceImage || !canvasRef.current) return;

    const processImage = async () => {
      setIsProcessing(true);
      setProgress({ current: 0, total: 0, filterName: '' });

      try {
        const resultCanvas = await applyFilterPipelineAsync(
          state.sourceImage!,
          state.layers,
          (current, total, filterName) => {
            setProgress({ current, total, filterName });
          }
        );

        // Update canvas dimensions
        const canvas = canvasRef.current!;
        if (canvas) {
          canvas.width = resultCanvas.width;
          canvas.height = resultCanvas.height;
          setDimensions({ width: resultCanvas.width, height: resultCanvas.height });

          // Draw result
          const ctx = canvas.getContext('2d')!;
          ctx.drawImage(resultCanvas, 0, 0);
        }
      } catch (err) {
        console.error('Error processing image:', err);
      } finally {
        setIsProcessing(false);
        setProgress({ current: 0, total: 0, filterName: '' });
      }
    };

    processImage();
  }, [state.sourceImage, state.layers]);

  if (!state.sourceImage) {
    return (
      <div className="flex items-center justify-center h-96 bg-gray-100 rounded-lg">
        <p className="text-gray-500">Upload an image to get started</p>
      </div>
    );
  }

  const progressPercentage = progress.total > 0
    ? Math.round((progress.current / progress.total) * 100)
    : 0;

  return (
    <div className="relative">
      {isProcessing && (
        <div className="absolute inset-0 bg-white bg-opacity-90 flex items-center justify-center z-10 rounded-lg">
          <div className="w-full max-w-md px-8">
            <div className="text-center mb-4">
              <div className="animate-pulse text-blue-600 mb-2">
                <svg className="h-12 w-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-gray-900">Processing Filters</p>
              {progress.filterName && (
                <p className="text-xs text-gray-600 mt-1">
                  Applying: <span className="font-semibold">{progress.filterName}</span>
                </p>
              )}
              <p className="text-xs text-gray-500 mt-1">
                {progress.current} of {progress.total} filters
              </p>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-blue-600 h-2.5 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>

            <div className="text-center mt-2">
              <span className="text-xs font-semibold text-blue-600">{progressPercentage}%</span>
            </div>
          </div>
        </div>
      )}
      <div className="bg-gray-100 rounded-lg p-4 overflow-auto max-h-[600px]">
        <canvas
          ref={canvasRef}
          className="max-w-full h-auto mx-auto"
          style={{ imageRendering: 'auto' }}
        />
        {dimensions.width > 0 && (
          <p className="text-xs text-gray-500 text-center mt-2">
            {dimensions.width} × {dimensions.height}
          </p>
        )}
      </div>
    </div>
  );
}
