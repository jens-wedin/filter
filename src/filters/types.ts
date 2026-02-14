import {
  FilterType,
  PixelationParams,
  RotationParams,
  BlurParams,
  MaskParams,
  DitherParams,
  ContrastParams,
  LuminanceParams,
  ColorSplashParams,
  BlackAndWhiteParams,
} from '../types';

// Filter function signature
export type FilterFunction = (
  imageData: ImageData,
  params: any,
  ctx: CanvasRenderingContext2D
) => ImageData;

// Parameter schema for UI generation
export interface ParamSchema {
  name: string;
  type: 'number' | 'select' | 'boolean';
  min?: number;
  max?: number;
  step?: number;
  default: any;
  options?: { label: string; value: any }[];
}

// Filter configuration metadata
export interface FilterConfig {
  type: FilterType;
  name: string;
  description: string;
  defaultParams: any;
  paramSchemas: ParamSchema[];
  filterFunction: FilterFunction;
}

// Default parameters for each filter type
export const DEFAULT_PARAMS: Record<FilterType, any> = {
  pixelation: { blockSize: 10 } as PixelationParams,
  rotation: { degrees: 45 } as RotationParams,
  blur: { radius: 5 } as BlurParams,
  mask: {
    shape: 'circle',
    x: 50,
    y: 50,
    width: 200,
    height: 200,
    invert: false,
  } as MaskParams,
  dither: { levels: 8 } as DitherParams,
  contrast: { amount: 0 } as ContrastParams,
  luminance: { brightness: 0 } as LuminanceParams,
  colorSplash: { hueTarget: 0, hueRange: 30, saturationThreshold: 20 } as ColorSplashParams,
  blackAndWhite: { mode: 'luminosity', threshold: 128 } as BlackAndWhiteParams,
};
