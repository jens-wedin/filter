// Core filter types
export type FilterType = 'pixelation' | 'rotation' | 'blur' | 'mask' | 'dither';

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

// Discriminated union for type-safe filter parameters
export type FilterParams =
  | { type: 'pixelation'; params: PixelationParams }
  | { type: 'rotation'; params: RotationParams }
  | { type: 'blur'; params: BlurParams }
  | { type: 'mask'; params: MaskParams }
  | { type: 'dither'; params: DitherParams };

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
