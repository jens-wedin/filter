import { useState } from 'react';
import { useFilter } from '../context/FilterContext';
import { FilterType } from '../types';
import { FILTER_CONFIGS } from '../filters';
import { LayerItem } from './LayerItem';

export function LayerList() {
  const { state, dispatch } = useFilter();
  const [isAddingLayer, setIsAddingLayer] = useState(false);
  const [draggedLayer, setDraggedLayer] = useState<string | null>(null);
  const [draggedOverLayer, setDraggedOverLayer] = useState<string | null>(null);

  const handleAddLayer = (filterType: FilterType) => {
    dispatch({ type: 'ADD_LAYER', payload: { filterType } });
    setIsAddingLayer(false);
  };

  const handleDragStart = (layer: any) => {
    setDraggedLayer(layer.id);
  };

  const handleDragOver = (layer: any) => {
    if (draggedLayer && draggedLayer !== layer.id) {
      setDraggedOverLayer(layer.id);
    }
  };

  const handleDragEnd = () => {
    if (draggedLayer && draggedOverLayer && draggedLayer !== draggedOverLayer) {
      // Find the dragged and target layers
      const draggedIndex = state.layers.findIndex(l => l.id === draggedLayer);
      const targetIndex = state.layers.findIndex(l => l.id === draggedOverLayer);

      if (draggedIndex !== -1 && targetIndex !== -1) {
        // Create new array with reordered layers
        const newLayers = [...state.layers];
        const [movedLayer] = newLayers.splice(draggedIndex, 1);
        newLayers.splice(targetIndex, 0, movedLayer);

        // Dispatch reorder action
        dispatch({ type: 'REORDER_LAYERS', payload: { layers: newLayers } });
      }
    }

    // Reset drag state
    setDraggedLayer(null);
    setDraggedOverLayer(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Layers</h2>
        <button
          onClick={() => setIsAddingLayer(!isAddingLayer)}
          className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm"
        >
          + Add Filter
        </button>
      </div>

      {isAddingLayer && (
        <div className="bg-white border border-gray-300 rounded-lg p-2 shadow-lg">
          <p className="text-xs font-semibold text-gray-700 mb-2 px-2">Select a filter:</p>
          <div className="space-y-1">
            {(Object.keys(FILTER_CONFIGS) as FilterType[]).map((filterType) => {
              const config = FILTER_CONFIGS[filterType];
              return (
                <button
                  key={filterType}
                  onClick={() => handleAddLayer(filterType)}
                  className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded text-sm"
                >
                  <div className="font-medium text-gray-900">{config.name}</div>
                  <div className="text-xs text-gray-500">{config.description}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="space-y-2">
        {state.layers.length === 0 ? (
          <div className="text-center py-8 text-gray-500 text-sm">
            No filters added yet. Click "Add Filter" to get started.
          </div>
        ) : (
          state.layers
            .sort((a, b) => a.order - b.order)
            .map((layer) => (
              <LayerItem
                key={layer.id}
                layer={layer}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDragEnd={handleDragEnd}
                isDragging={draggedLayer === layer.id}
                isDraggedOver={draggedOverLayer === layer.id}
              />
            ))
        )}
      </div>
    </div>
  );
}
