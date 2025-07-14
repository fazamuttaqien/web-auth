import { create } from 'zustand';
import { createFilterStore, FilterState } from '../common/use-filter-store';

interface ManagementFilter {
  search?: string;
  sortOrder?: string;
  size?: number | string;
  page?: number | string;
  searchSelect?: string;
  endpoint_id?: string;
}

interface HostActionManagementStore extends FilterState<ManagementFilter> {
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  isOpenModalDelete: boolean;
  setIsOpenModalDelete: (isOpenModalDelete: boolean) => void;
  rowSelected: Record<string, unknown>;
  setRowSelected: (rowSelected: Record<string, unknown>) => void;
  rowSelectedEndpoint: Record<string, unknown>;
  setRowSelectedEndpoint: (rowSelected: Record<string, unknown>) => void;
}

const initialFilterState: ManagementFilter = {
  search: '',
  sortOrder: 'asc',
  size: 10,
  page: 1,
  searchSelect: '',
  endpoint_id: '',
};

export const useHostActionManagementStore = create<HostActionManagementStore>((set, get, api) => ({
  ...createFilterStore<ManagementFilter>(initialFilterState)(set, get, api),
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
  isOpenModalDelete: false,
  setIsOpenModalDelete: (isOpenModalDelete) => set({ isOpenModalDelete: isOpenModalDelete }),
  rowSelected: {},
  setRowSelected: (rowSelected) => set({ rowSelected: rowSelected }),
  rowSelectedEndpoint: {},
  setRowSelectedEndpoint: (rowSelectedEndpoint) =>
    set({ rowSelectedEndpoint: rowSelectedEndpoint }),
}));
