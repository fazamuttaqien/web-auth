import { create } from 'zustand';
import { createFilterStore, FilterState } from './common/use-filter-store';

interface PermissionManagementFilter {
  search?: string;
  sortOrder?: string;
  size?: number | string;
  page?: number | string;
}

interface PermissionManagementStore extends FilterState<PermissionManagementFilter> {
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

const initialFilterState: PermissionManagementFilter = {
  search: '',
  sortOrder: 'asc',
  size: 10,
  page: 1,
};

export const usePermissionManagementStore = create<PermissionManagementStore>((set, get, api) => ({
  ...createFilterStore<PermissionManagementFilter>(initialFilterState)(set, get, api),
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
}));
