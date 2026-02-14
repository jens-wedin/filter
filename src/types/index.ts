// Core filter types
export type FilterType = 'pixelation' | 'rotation' | 'blur' | 'mask' | 'dither' | 'contrast' | 'luminance' | 'colorSplash' | 'blackAndWhite' | 'vignette';

// Filter parameter types for each filter
export interface PixelationParams {
  blockSize: number;
}

export interface RotationParams {
  degrees: number;
}

export interface BlurParams {
  radius: number;
}

export interface MaskParams {
  shape: 'circle' | 'rectangle';
  x: number;
  y: number;
  width: number;
  height: number;
  invert: boolean;
}

export interface DitherParams {
  levels: number;
}

export interface ContrastParams {
  amount: number; // -100 to 100
}

export interface LuminanceParams {
  brightness: number; // -100 to 100
}

export interface ColorSplashParams {
  hueTarget: number; // 0-360 (target hue to preserve)
  hueRange: number; // 0-180 (range around target)
  saturationThreshold: number; // 0-100 (minimum saturation to preserve)
}

export interface BlackAndWhiteParams {
  mode: 'grayscale' | 'threshold' | 'luminosity' | 'average';
  threshold: number; // 0-255 (for threshold mode)
}

export interface VignetteParams {
  intensity: number; // 0-100 (darkness of edges)
  radius: number; // 0-100 (where darkening starts, 0=center, 100=edge)
  softness: number; // 0-100 (transition smoothness)
}

// Discriminated union for type-safe filter parameters
export type FilterParams =
  | { type: 'pixelation'; params: PixelationParams }
  | { type: 'rotation'; params: RotationParams }
  | { type: 'blur'; params: BlurParams }
  | { type: 'mask'; params: MaskParams }
  | { type: 'dither'; params: DitherParams }
  | { type: 'contrast'; params: ContrastParams }
  | { type: 'luminance'; params: LuminanceParams }
  | { type: 'colorSplash'; params: ColorSplashParams }
  | { type: 'blackAndWhite'; params: BlackAndWhiteParams }
  | { type: 'vignette'; params: VignetteParams };

// Filter layer representation
export interface FilterLayer {
  id: string;
  type: FilterType;
  enabled: boolean;
  params: any; // Will be one of the specific param types above
  order: number;
}

// Application state
export interface AppState {
  sourceImage: HTMLImageElement | null;
  layers: FilterLayer[];
  selectedLayerId: string | null;
}

// Action types for reducer
export type Action =
  | { type: 'SET_IMAGE'; payload: HTMLImageElement }
  | { type: 'ADD_LAYER'; payload: { filterType: FilterType } }
  | { type: 'UPDATE_LAYER'; payload: { id: string; updates: Partial<FilterLayer> } }
  | { type: 'REMOVE_LAYER'; payload: { id: string } }
  | { type: 'REORDER_LAYERS'; payload: { layers: FilterLayer[] } }
  | { type: 'TOGGLE_LAYER'; payload: { id: string } }
  | { type: 'SELECT_LAYER'; payload: { id: string | null } };
