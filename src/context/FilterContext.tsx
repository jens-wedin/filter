import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { AppState, Action, FilterLayer } from '../types';
import { DEFAULT_PARAMS } from '../filters/types';

// Initial state
const initialState: AppState = {
  sourceImage: null,
  layers: [],
  selectedLayerId: null,
};

// Reducer function
function filterReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_IMAGE':
      return {
        ...state,
        sourceImage: action.payload,
        layers: [], // Reset layers when new image is uploaded
        selectedLayerId: null,
      };

    case 'ADD_LAYER': {
      const newLayer: FilterLayer = {
        id: crypto.randomUUID(),
        type: action.payload.filterType,
        enabled: true,
        params: DEFAULT_PARAMS[action.payload.filterType],
        order: state.layers.length,
      };
      return {
        ...state,
        layers: [...state.layers, newLayer],
        selectedLayerId: newLayer.id, // Auto-select newly added layer
      };
    }

    case 'UPDATE_LAYER': {
      const { id, updates } = action.payload;
      return {
        ...state,
        layers: state.layers.map((layer) =>
          layer.id === id ? { ...layer, ...updates } : layer
        ),
      };
    }

    case 'REMOVE_LAYER': {
      const newLayers = state.layers
        .filter((layer) => layer.id !== action.payload.id)
        .map((layer, index) => ({ ...layer, order: index })); // Reorder after removal

      const wasSelected = state.selectedLayerId === action.payload.id;
      return {
        ...state,
        layers: newLayers,
        selectedLayerId: wasSelected ? null : state.selectedLayerId,
      };
    }

    case 'REORDER_LAYERS':
      return {
        ...state,
        layers: action.payload.layers.map((layer, index) => ({
          ...layer,
          order: index,
        })),
      };

    case 'TOGGLE_LAYER': {
      const { id } = action.payload;
      return {
        ...state,
        layers: state.layers.map((layer) =>
          layer.id === id ? { ...layer, enabled: !layer.enabled } : layer
        ),
      };
    }

    case 'SELECT_LAYER':
      return {
        ...state,
        selectedLayerId: action.payload.id,
      };

    default:
      return state;
  }
}

// Context type
interface FilterContextType {
  state: AppState;
  dispatch: React.Dispatch<Action>;
}

// Create context
const FilterContext = createContext<FilterContextType | undefined>(undefined);

// Provider component
export function FilterProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(filterReducer, initialState);

  return (
    <FilterContext.Provider value={{ state, dispatch }}>
      {children}
    </FilterContext.Provider>
  );
}

// Custom hook for using the context
export function useFilter() {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilter must be used within a FilterProvider');
  }
  return context;
}
