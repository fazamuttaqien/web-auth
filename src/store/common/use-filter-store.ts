import { StateCreator } from 'zustand';
// this state can reused in many filter table instead doing same thing in others state

export interface FilterState<TFilter> {
  filter: TFilter;
  setFilter: (updateFn: (prev: TFilter) => TFilter) => void;
  resetFilter: () => void;
}

/**
 * returns a zustand slice (partial state + actions) for filter logic
 */
export function createFilterStore<TFilter>(
  initialFilter: TFilter,
): StateCreator<FilterState<TFilter>> {
  return (set) => ({
    filter: initialFilter,
    setFilter: (updateFn) => set((state) => ({ filter: updateFn(state.filter) })),
    resetFilter: () => set({ filter: initialFilter }),
  });
}
