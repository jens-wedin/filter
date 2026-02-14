import { useFilter } from '../context/FilterContext';
import { FILTER_CONFIGS } from '../filters';

export function FilterControls() {
  const { state, dispatch } = useFilter();

  const selectedLayer = state.layers.find((l) => l.id === state.selectedLayerId);

  if (!selectedLayer) {
    return (
      <div className="bg-gray-50 rounded-lg p-6 text-center text-gray-500">
        Select a layer to edit its parameters
      </div>
    );
  }

  const filterConfig = FILTER_CONFIGS[selectedLayer.type];

  const handleParamChange = (paramName: string, value: any) => {
    dispatch({
      type: 'UPDATE_LAYER',
      payload: {
        id: selectedLayer.id,
        updates: {
          params: {
            ...selectedLayer.params,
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
        id: selectedLayer.id,
        updates: {
          params: filterConfig.defaultParams,
        },
      },
    });
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">{filterConfig.name}</h3>
        <button
          onClick={handleReset}
          className="text-sm text-blue-600 hover:text-blue-800"
        >
          Reset
        </button>
      </div>

      <div className="space-y-4">
        {filterConfig.paramSchemas.map((schema) => {
          const currentValue = selectedLayer.params[schema.name];

          return (
            <div key={schema.name}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {schema.name.charAt(0).toUpperCase() + schema.name.slice(1)}
              </label>

              {schema.type === 'number' && (
                <div className="space-y-2">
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
                      className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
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
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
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
                  <span className="text-sm text-gray-700">Enable</span>
                </label>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
