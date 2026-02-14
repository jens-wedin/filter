import { useEffect, useRef, useState } from 'react';
import { useFilter } from '../context/FilterContext';
import { applyFilterPipeline } from '../utils/canvas';

export function PreviewCanvas() {
  const { state } = useFilter();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!state.sourceImage || !canvasRef.current) return;

    const processImage = async () => {
      setIsProcessing(true);

      // Use setTimeout to allow UI to update before heavy processing
      setTimeout(() => {
        try {
          const resultCanvas = applyFilterPipeline(state.sourceImage!, state.layers);

          // Update canvas dimensions
          const canvas = canvasRef.current!;
          canvas.width = resultCanvas.width;
          canvas.height = resultCanvas.height;
          setDimensions({ width: resultCanvas.width, height: resultCanvas.height });

          // Draw result
          const ctx = canvas.getContext('2d')!;
          ctx.drawImage(resultCanvas, 0, 0);
        } catch (err) {
          console.error('Error processing image:', err);
        } finally {
          setIsProcessing(false);
        }
      }, 0);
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

  return (
    <div className="relative">
      {isProcessing && (
        <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10 rounded-lg">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-2 text-sm text-gray-600">Processing...</p>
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
