import { FilterProvider } from './context/FilterContext'
import {
  ImageUploader,
  PreviewCanvas,
  LayerList,
  DownloadButton,
} from './components'

function App() {
  return (
    <FilterProvider>
      <div className="min-h-screen bg-gray-100">
        <header className="bg-white shadow">
          <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-gray-900">Visual Filter App</h1>
            <p className="mt-2 text-sm text-gray-600">
              Create stunning visual effects with layered filters
            </p>
          </div>
        </header>

        <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left sidebar - Controls */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Upload Image</h2>
                <ImageUploader />
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <LayerList />
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <DownloadButton />
              </div>
            </div>

            {/* Right side - Preview */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Preview</h2>
                <PreviewCanvas />
              </div>
            </div>
          </div>
        </main>

        <footer className="mt-12 py-6 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-center text-sm text-gray-500">
              Built with React, TypeScript, and Tailwind CSS
            </p>
          </div>
        </footer>
      </div>
    </FilterProvider>
  )
}

export default App
