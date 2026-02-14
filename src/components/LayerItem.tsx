import { useState } from 'react';
import { FilterLayer } from '../types';
import { useFilter } from '../context/FilterContext';
import { FILTER_CONFIGS } from '../filters';

interface LayerItemProps {
  layer: FilterLayer;
  onDragStart: (layer: FilterLayer) => void;
  onDragOver: (layer: FilterLayer) => void;
  onDragEnd: () => void;
  isDragging: boolean;
  isDraggedOver: boolean;
}

export function LayerItem({
  layer,
  onDragStart,
  onDragOver,
  onDragEnd,
  isDragging,
  isDraggedOver
}: LayerItemProps) {
  const { dispatch } = useFilter();
  const filterConfig = FILTER_CONFIGS[layer.type];
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggle = () => {
    dispatch({ type: 'TOGGLE_LAYER', payload: { id: layer.id } });
  };

  const handleDelete = () => {
    dispatch({ type: 'REMOVE_LAYER', payload: { id: layer.id } });
  };

  const handleParamChange = (paramName: string, value: any) => {
    dispatch({
      type: 'UPDATE_LAYER',
      payload: {
        id: layer.id,
        updates: {
          params: {
            ...layer.params,
            [paramName]: value,
          },
        },
      },
    });
  };

  const handleReset = () => {
    dispatch({
      type: 'UPDATE_LAYER',
      payload: {
        id: layer.id,
        updates: {
          params: filterConfig.defaultParams,
        },
      },
    });
  };

  const handleDragStart = (e: React.DragEvent) => {
    e.stopPropagation();
    onDragStart(layer);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onDragOver(layer);
  };

  const handleDragEnd = () => {
    onDragEnd();
  };

  return (
    <div
      className={`
        rounded-lg border-2 transition-all
        ${isDragging ? 'opacity-40' : ''}
        ${isDraggedOver ? 'border-blue-400 border-dashed bg-blue-50' : 'border-gray-200'}
        ${isExpanded ? 'bg-white' : 'bg-white hover:bg-gray-50'}
      `}
    >
      <div
        draggable
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        className="p-3 cursor-grab active:cursor-grabbing"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 flex-1">
            {/* Drag handle icon */}
            <svg
              className="h-5 w-5 text-gray-400 cursor-grab active:cursor-grabbing flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M7 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 2zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 14zm6-8a2 2 0 1 0-.001-4.001A2 2 0 0 0 13 6zm0 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 14z"></path>
            </svg>
            <input
              type="checkbox"
              checked={layer.enabled}
              onChange={handleToggle}
              onClick={(e) => e.stopPropagation()}
              className="h-4 w-4 text-blue-600 rounded"
            />
            <div className="flex-1">
              <p className="font-medium text-sm text-gray-900">{filterConfig.name}</p>
              <p className="text-xs text-gray-500">{filterConfig.description}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsExpanded(!isExpanded);
              }}
              className="text-gray-500 hover:text-gray-700 p-1"
              title={isExpanded ? "Collapse" : "Expand"}
            >
              <svg
                className={`h-5 w-5 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleDelete();
              }}
              className="text-red-500 hover:text-red-700 p-1"
              title="Delete layer"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Expanded controls section */}
      {isExpanded && (
        <div className="px-3 pb-3 pt-2 border-t border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-semibold text-gray-700">Parameters</p>
            <button
              onClick={handleReset}
              className="text-xs text-blue-600 hover:text-blue-800"
            >
              Reset
            </button>
          </div>
          <div className="space-y-3">
            {filterConfig.paramSchemas.map((schema) => {
              const currentValue = layer.params[schema.name];

              return (
                <div key={schema.name}>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    {schema.name.charAt(0).toUpperCase() + schema.name.slice(1)}
                  </label>

                  {schema.type === 'number' && (
                    <div className="space-y-1">
                      <input
                        type="range"
                        min={schema.min}
                        max={schema.max}
                        step={schema.step}
                        value={currentValue}
                        onChange={(e) => handleParamChange(schema.name, Number(e.target.value))}
                        className="w-full"
                      />
                      <div className="flex items-center space-x-2">
                        <input
                          type="number"
                          min={schema.min}
                          max={schema.max}
                          step={schema.step}
                          value={currentValue}
                          onChange={(e) => handleParamChange(schema.name, Number(e.target.value))}
                          className="w-16 px-2 py-1 border border-gray-300 rounded text-xs"
                        />
                        <span className="text-xs text-gray-500">
                          ({schema.min} - {schema.max})
                        </span>
                      </div>
                    </div>
                  )}

                  {schema.type === 'select' && schema.options && (
                    <select
                      value={currentValue}
                      onChange={(e) => handleParamChange(schema.name, e.target.value)}
                      className="w-full px-2 py-1 border border-gray-300 rounded-md text-xs"
                    >
                      {schema.options.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  )}

                  {schema.type === 'boolean' && (
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={currentValue}
                        onChange={(e) => handleParamChange(schema.name, e.target.checked)}
                        className="h-4 w-4 text-blue-600 rounded"
                      />
                      <span className="text-xs text-gray-700">Enable</span>
                    </label>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
