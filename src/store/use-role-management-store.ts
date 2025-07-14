import { create } from 'zustand';
import { createFilterStore, FilterState } from './common/use-filter-store';
import { RoleManagementType } from '@/types/type';

interface RoleManagementFilter {
  search?: string;
  sortOrder?: string;
  size?: number | string;
  page?: number | string;
}

type CheckboxEntry = {
  id: number;
  is_enabled: boolean;
  name: string;
};

interface RoleManagementStore extends FilterState<RoleManagementFilter> {
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  isOpenModalDelete: boolean;
  setIsOpenModalDelete: (isOpenModalDelete: boolean) => void;
  rowSelected: Record<string, unknown>;
  setRowSelected: (rowSelected: Record<string, unknown>) => void;
  rowSelectedHost: Record<string, unknown>;
  setRowSelectedHost: (rowSelected: Record<string, unknown>) => void;
  checkboxStates: {
    [moduleName: string]: CheckboxEntry[];
  };
  rowActionData: {
    [moduleName: string]: CheckboxEntry[];
  };

  setCheckboxState: (moduleName: string, entry: CheckboxEntry) => void;
  setMultipleCheckboxStates: (moduleName: string, entries: CheckboxEntry[]) => void;
  toggleRowActionsByRowName: (row: RoleManagementType, enabled: boolean) => void;
  setRowActionData: (moduleName: string, entry: CheckboxEntry) => void;
  resetCheckboxStates: () => void;
}

const initialFilterState: RoleManagementFilter = {
  search: '',
  sortOrder: 'asc',
  size: 10,
  page: 1,
};

export const useRoleManagementStore = create<RoleManagementStore>((set, get, api) => ({
  ...createFilterStore<RoleManagementFilter>(initialFilterState)(set, get, api),
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
  isOpenModalDelete: false,
  setIsOpenModalDelete: (isOpenModalDelete) => set({ isOpenModalDelete: isOpenModalDelete }),
  rowSelected: {},
  setRowSelected: (rowSelected) => set({ rowSelected: rowSelected }),
  rowSelectedHost: {},
  setRowSelectedHost: (rowSelectedHost) => set({ rowSelectedHost: rowSelectedHost }),
  checkboxStates: {},
  rowActionData: {},
  setCheckboxState: (moduleName, newEntry) =>
    set((state) => {
      const existing = state.checkboxStates[moduleName] || [];

      const updated = existing.some((e) => e.id === newEntry.id)
        ? existing.map((e) => (e.id === newEntry.id ? newEntry : e))
        : [...existing, newEntry];

      return {
        checkboxStates: {
          ...state.checkboxStates,
          [moduleName]: updated,
        },
      };
    }),

  setMultipleCheckboxStates: (moduleName, entries) =>
    set((state) => ({
      checkboxStates: {
        ...state.checkboxStates,
        [moduleName]: entries,
      },
    })),

  setRowActionData: (moduleName, newEntry) =>
    set((state) => {
      const existing = state.checkboxStates[moduleName] || [];

      const updated = existing.some((e) => e.id === newEntry.id)
        ? existing.map((e) => (e.id === newEntry.id ? newEntry : e))
        : [...existing, newEntry];

      return {
        checkboxStates: {
          ...state.checkboxStates,
          [moduleName]: updated,
        },
      };
    }),
  toggleRowActionsByRowName: (row, enabled) =>
    set((state) => {
      const updatedEntries: CheckboxEntry[] = row.actions.map((action) => ({
        id: action.id,
        is_enabled: enabled,
        name: action.name,
      }));

      return {
        checkboxStates: {
          ...state.checkboxStates,
          [row.module_name]: updatedEntries,
        },
      };
    }),
  resetCheckboxStates: () => set({ checkboxStates: {} }),
}));
