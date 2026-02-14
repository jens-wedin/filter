import { FilterType } from '../types';
import { FilterConfig, ParamSchema } from './types';
import { pixelationFilter } from './pixelation';
import { rotationFilter } from './rotation';
import { blurFilter } from './blur';
import { maskFilter } from './mask';
import { ditherFilter } from './dither';
import { contrastFilter } from './contrast';
import { luminanceFilter } from './luminance';
import { colorSplashFilter } from './colorSplash';
import { blackAndWhiteFilter } from './blackAndWhite';
import { vignetteFilter } from './vignette';

// Parameter schemas for each filter
const pixelationSchemas: ParamSchema[] = [
  {
    name: 'blockSize',
    type: 'number',
    min: 1,
    max: 50,
    step: 1,
    default: 10,
  },
];

const rotationSchemas: ParamSchema[] = [
  {
    name: 'degrees',
    type: 'number',
    min: 0,
    max: 360,
    step: 1,
    default: 45,
  },
];

const blurSchemas: ParamSchema[] = [
  {
    name: 'radius',
    type: 'number',
    min: 0,
    max: 50,
    step: 1,
    default: 5,
  },
];

const maskSchemas: ParamSchema[] = [
  {
    name: 'shape',
    type: 'select',
    default: 'circle',
    options: [
      { label: 'Circle', value: 'circle' },
      { label: 'Rectangle', value: 'rectangle' },
    ],
  },
  {
    name: 'x',
    type: 'number',
    min: 0,
    max: 2000,
    step: 10,
    default: 50,
  },
  {
    name: 'y',
    type: 'number',
    min: 0,
    max: 2000,
    step: 10,
    default: 50,
  },
  {
    name: 'width',
    type: 'number',
    min: 10,
    max: 2000,
    step: 10,
    default: 200,
  },
  {
    name: 'height',
    type: 'number',
    min: 10,
    max: 2000,
    step: 10,
    default: 200,
  },
  {
    name: 'invert',
    type: 'boolean',
    default: false,
  },
];

const ditherSchemas: ParamSchema[] = [
  {
    name: 'levels',
    type: 'number',
    min: 2,
    max: 256,
    step: 1,
    default: 8,
  },
];

const contrastSchemas: ParamSchema[] = [
  {
    name: 'amount',
    type: 'number',
    min: -100,
    max: 100,
    step: 1,
    default: 0,
  },
];

const luminanceSchemas: ParamSchema[] = [
  {
    name: 'brightness',
    type: 'number',
    min: -100,
    max: 100,
    step: 1,
    default: 0,
  },
];

const colorSplashSchemas: ParamSchema[] = [
  {
    name: 'hueTarget',
    type: 'number',
    min: 0,
    max: 360,
    step: 1,
    default: 0,
  },
  {
    name: 'hueRange',
    type: 'number',
    min: 0,
    max: 180,
    step: 5,
    default: 30,
  },
  {
    name: 'saturationThreshold',
    type: 'number',
    min: 0,
    max: 100,
    step: 5,
    default: 20,
  },
];

const blackAndWhiteSchemas: ParamSchema[] = [
  {
    name: 'mode',
    type: 'select',
    default: 'luminosity',
    options: [
      { label: 'Luminosity', value: 'luminosity' },
      { label: 'Grayscale', value: 'grayscale' },
      { label: 'Average', value: 'average' },
      { label: 'Threshold', value: 'threshold' },
    ],
  },
  {
    name: 'threshold',
    type: 'number',
    min: 0,
    max: 255,
    step: 1,
    default: 128,
  },
];

const vignetteSchemas: ParamSchema[] = [
  {
    name: 'intensity',
    type: 'number',
    min: 0,
    max: 100,
    step: 1,
    default: 60,
  },
  {
    name: 'radius',
    type: 'number',
    min: 0,
    max: 100,
    step: 1,
    default: 50,
  },
  {
    name: 'softness',
    type: 'number',
    min: 0,
    max: 100,
    step: 1,
    default: 50,
  },
];

// Filter configurations
export const FILTER_CONFIGS: Record<FilterType, FilterConfig> = {
  pixelation: {
    type: 'pixelation',
    name: 'Pixelation',
    description: 'Create pixel art effect by grouping pixels into blocks',
    defaultParams: { blockSize: 10 },
    paramSchemas: pixelationSchemas,
    filterFunction: pixelationFilter,
  },
  rotation: {
    type: 'rotation',
    name: 'Rotation',
    description: 'Rotate the image by a specified angle',
    defaultParams: { degrees: 45 },
    paramSchemas: rotationSchemas,
    filterFunction: rotationFilter,
  },
  blur: {
    type: 'blur',
    name: 'Blur',
    description: 'Apply Gaussian blur effect',
    defaultParams: { radius: 5 },
    paramSchemas: blurSchemas,
    filterFunction: blurFilter,
  },
  mask: {
    type: 'mask',
    name: 'Mask',
    description: 'Apply circular or rectangular mask to the image',
    defaultParams: { shape: 'circle', x: 50, y: 50, width: 200, height: 200, invert: false },
    paramSchemas: maskSchemas,
    filterFunction: maskFilter,
  },
  dither: {
    type: 'dither',
    name: 'Dither',
    description: 'Apply Floyd-Steinberg dithering for retro effect',
    defaultParams: { levels: 8 },
    paramSchemas: ditherSchemas,
    filterFunction: ditherFilter,
  },
  contrast: {
    type: 'contrast',
    name: 'Contrast',
    description: 'Adjust image contrast',
    defaultParams: { amount: 0 },
    paramSchemas: contrastSchemas,
    filterFunction: contrastFilter,
  },
  luminance: {
    type: 'luminance',
    name: 'Luminance',
    description: 'Adjust image brightness',
    defaultParams: { brightness: 0 },
    paramSchemas: luminanceSchemas,
    filterFunction: luminanceFilter,
  },
  colorSplash: {
    type: 'colorSplash',
    name: 'Color Splash',
    description: 'Keep one color range, make rest black & white',
    defaultParams: { hueTarget: 0, hueRange: 30, saturationThreshold: 20 },
    paramSchemas: colorSplashSchemas,
    filterFunction: colorSplashFilter,
  },
  blackAndWhite: {
    type: 'blackAndWhite',
    name: 'Black & White',
    description: 'Convert to black and white with different modes',
    defaultParams: { mode: 'luminosity', threshold: 128 },
    paramSchemas: blackAndWhiteSchemas,
    filterFunction: blackAndWhiteFilter,
  },
  vignette: {
    type: 'vignette',
    name: 'Vignette',
    description: 'Darken edges while keeping center bright',
    defaultParams: { intensity: 60, radius: 50, softness: 50 },
    paramSchemas: vignetteSchemas,
    filterFunction: vignetteFilter,
  },
};

// Export individual filters
export {
  pixelationFilter,
  rotationFilter,
  blurFilter,
  maskFilter,
  ditherFilter,
  contrastFilter,
  luminanceFilter,
  colorSplashFilter,
  blackAndWhiteFilter,
  vignetteFilter,
};
