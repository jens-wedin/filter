# Visual Filter App

A interactive web application for creating  visual effects through layered image filtering. Upload an image, stack multiple filters, and watch the live preview update as you adjust parameters in real-time.

![Visual Filter App](https://via.placeholder.com/800x400?text=Add+Screenshot+Here)

## ✨ Features

### Core Functionality
- **🖼️ Image Upload**: Drag-and-drop or click to upload images (PNG, JPG, GIF up to 10MB)
- **🎨 5 Built-in Filters**:
  - **Pixelation**: Create retro pixel art effects
  - **Rotation**: Rotate images at any angle (0-360°)
  - **Blur**: Apply Gaussian blur with adjustable radius
  - **Mask**: Circle or rectangle masking with invert option
  - **Dither**: Floyd-Steinberg dithering for vintage aesthetics
- **📚 Layer System**: Stack multiple filters with drag-and-drop reordering
- **👁️ Live Preview**: Real-time preview updates as you adjust parameters
- **💾 Export**: Download processed images as PNG or JPG with quality control

### User Experience
- **Expandable Controls**: Each filter layer has inline, collapsible parameter controls
- **Drag-and-Drop Reordering**: Visual drag-and-drop to change filter order
- **Enable/Disable Layers**: Toggle filters on/off without deleting them
- **Reset to Defaults**: Quickly restore default parameters for any filter
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## 🚀 Tech Stack

- **React 18** - Modern UI component library
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **HTML Canvas API** - Native browser image processing (zero dependencies)
- **React Context + useReducer** - Global state management

## 📦 Installation

### Prerequisites
- Node.js 16+ and npm

### Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd filter
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173`
   - The app should open automatically

## 🎯 Usage

### Basic Workflow

1. **Upload an Image**
   - Drag and drop an image onto the upload zone, or
   - Click the upload area to browse and select a file
   - Supported formats: PNG, JPG, GIF (max 10MB)

2. **Add Filters**
   - Click the **"+ Add Filter"** button in the Layers section
   - Select from available filters (Pixelation, Rotation, Blur, Mask, Dither)
   - Add multiple filters to create complex effects

3. **Adjust Parameters**
   - Click the **▼ expand arrow** on any layer to reveal its controls
   - Use sliders and inputs to adjust filter parameters
   - The preview updates in real-time as you make changes
   - Click **"Reset"** to restore default values for a filter

4. **Manage Layers**
   - **Reorder**: Drag layers by the grip icon (⋮⋮) to change the order
   - **Toggle**: Click the checkbox to enable/disable a filter
   - **Delete**: Click the trash icon to remove a layer
   - **Expand Multiple**: Open several layers simultaneously to compare settings

5. **Export Your Creation**
   - Choose format: PNG (lossless) or JPG (adjustable quality)
   - Adjust JPG quality slider if needed (10-100%)
   - Click **"Download Image"** to save your filtered masterpiece

### Tips & Tricks

- **Order Matters**: Filters are applied sequentially from top to bottom. Changing the order creates different results!
- **Experiment**: Try stacking the same filter multiple times for extreme effects
- **Non-Destructive**: All edits are non-destructive - you can always reset or remove filters
- **Performance**: For very large images, processing may take a few seconds

## 📁 Project Structure

```
filter/
├── src/
│   ├── components/          # React components
│   │   ├── ImageUploader.tsx    # File upload with drag-and-drop
│   │   ├── PreviewCanvas.tsx    # Live filtered image preview
│   │   ├── LayerList.tsx        # Layer management UI
│   │   ├── LayerItem.tsx        # Individual layer with controls
│   │   ├── DownloadButton.tsx   # Export functionality
│   │   └── index.ts             # Component exports
│   │
│   ├── filters/             # Filter implementations
│   │   ├── pixelation.ts        # Pixel art effect
│   │   ├── rotation.ts          # Image rotation
│   │   ├── blur.ts              # Gaussian blur
│   │   ├── mask.ts              # Shape masking
│   │   ├── dither.ts            # Floyd-Steinberg dithering
│   │   ├── types.ts             # Filter type definitions
│   │   └── index.ts             # Filter registry & configs
│   │
│   ├── context/             # State management
│   │   └── FilterContext.tsx    # Global app state with useReducer
│   │
│   ├── utils/               # Helper functions
│   │   ├── canvas.ts            # Canvas utilities & filter pipeline
│   │   ├── image.ts             # Image loading & validation
│   │   └── download.ts          # File download utilities
│   │
│   ├── types/               # TypeScript definitions
│   │   └── index.ts             # Core type definitions
│   │
│   ├── App.tsx              # Root component
│   ├── main.tsx             # React entry point
│   └── index.css            # Global styles & Tailwind imports
│
├── public/                  # Static assets
├── index.html               # HTML entry point
├── package.json             # Dependencies & scripts
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite build configuration
├── tailwind.config.js       # Tailwind CSS configuration
└── README.md                # This file
```

## 🛠️ Development

### Available Commands

```bash
# Start development server with HMR
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run TypeScript type checking
npm run type-check
```

### Adding a New Filter

The architecture makes it easy to add new filters. Here's how:

1. **Create the filter file** in `src/filters/`
   ```typescript
   // src/filters/myfilter.ts
   import { FilterFunction } from './types';
   import { MyFilterParams } from '../types';

   export const myFilter: FilterFunction = (
     imageData: ImageData,
     params: MyFilterParams,
     ctx: CanvasRenderingContext2D
   ): ImageData => {
     const { width, height, data } = imageData;
     const output = new ImageData(width, height);

     // Your filter logic here
     // Manipulate output.data

     return output;
   };
   ```

2. **Define parameter types** in `src/types/index.ts`
   ```typescript
   export interface MyFilterParams {
     intensity: number;
     mode: 'fast' | 'quality';
   }

   // Add to FilterType union
   export type FilterType = 'pixelation' | 'rotation' | 'blur' | 'mask' | 'dither' | 'myfilter';
   ```

3. **Register the filter** in `src/filters/index.ts`
   ```typescript
   import { myFilter } from './myfilter';

   export const FILTER_CONFIGS: Record<FilterType, FilterConfig> = {
     // ... existing filters
     myfilter: {
       type: 'myfilter',
       name: 'My Filter',
       description: 'Does something cool',
       defaultParams: { intensity: 50, mode: 'fast' },
       paramSchemas: [
         {
           name: 'intensity',
           type: 'number',
           min: 0,
           max: 100,
           step: 1,
           default: 50,
         },
         {
           name: 'mode',
           type: 'select',
           default: 'fast',
           options: [
             { label: 'Fast', value: 'fast' },
             { label: 'Quality', value: 'quality' },
           ],
         },
       ],
       filterFunction: myFilter,
     },
   };
   ```

4. **Export the filter** in `src/filters/index.ts`
   ```typescript
   export { myFilter };
   ```

That's it! The UI will automatically generate controls for your filter based on the parameter schemas.

## 🎨 Filter Implementation Guide

### Filter Function Signature

All filters follow this signature:

```typescript
type FilterFunction = (
  imageData: ImageData,  // Input image data
  params: any,           // Filter-specific parameters
  ctx: CanvasRenderingContext2D  // Canvas context (if needed)
) => ImageData;          // Output image data
```

### Working with ImageData

```typescript
const { width, height, data } = imageData;

// data is a Uint8ClampedArray with format [r, g, b, a, r, g, b, a, ...]
// To access pixel at (x, y):
const index = (y * width + x) * 4;
const red = data[index];
const green = data[index + 1];
const blue = data[index + 2];
const alpha = data[index + 3];

// Create output
const output = new ImageData(width, height);
output.data[index] = newRed;
output.data[index + 1] = newGreen;
output.data[index + 2] = newBlue;
output.data[index + 3] = newAlpha;
```

### Performance Tips

- Use typed arrays for better performance
- Cache calculations outside of pixel loops
- Consider using Web Workers for CPU-intensive filters
- For large radius operations (like blur), use separable filters

## 🔮 Future Enhancements

Potential features for future versions:

- [ ] **More Filters**: Brightness, contrast, saturation, edge detection, sharpen, vignette, etc.
- [ ] **Undo/Redo**: History stack for reverting changes
- [ ] **Preset Combinations**: Save and load filter configurations
- [ ] **Layer Opacity**: Control transparency of each filter layer
- [ ] **Blend Modes**: Photoshop-style blend modes between layers
- [ ] **Batch Processing**: Apply filters to multiple images at once
- [ ] **Before/After Slider**: Compare original vs filtered image
- [ ] **Keyboard Shortcuts**: Faster workflow with hotkeys
- [ ] **Export Formats**: WebP, AVIF support
- [ ] **Custom Filters**: User-defined WebGL shaders
- [ ] **Cloud Save**: Save projects to cloud storage
- [ ] **Sharing**: Generate shareable links to filter configurations

## 🧪 Testing

Manual testing checklist:

- [x] Upload various image formats (PNG, JPG, GIF)
- [x] Test each filter individually
- [x] Stack multiple filters and verify order matters
- [x] Enable/disable layers
- [x] Drag-and-drop layer reordering
- [x] Delete layers
- [x] Expand/collapse layer controls
- [x] Adjust all parameter types (sliders, selects, checkboxes)
- [x] Reset filter parameters
- [x] Download as PNG and JPG
- [x] Test on different screen sizes
- [x] Test with large images (2000x2000+)
- [x] Test with very small images (50x50)
- [x] Test with images containing transparency

## 🐛 Known Issues

None currently! If you find a bug, please report it.

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙏 Acknowledgments

- Built with modern web technologies
- Filter algorithms inspired by classic image processing techniques
- UI/UX design focused on simplicity and efficiency

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**

*Create. Filter. Express.*
