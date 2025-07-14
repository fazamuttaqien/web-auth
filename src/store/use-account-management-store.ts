import { create } from 'zustand';
import { createFilterStore, FilterState } from './common/use-filter-store';

interface AccountManagementFilter {
  search?: string;
  sortOrder?: string;
  size?: number | string;
  page?: number | string;
}

interface AccountManagementStore extends FilterState<AccountManagementFilter> {
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  isOpenModalDelete: boolean;
  setIsOpenModalDelete: (isOpenModalDelete: boolean) => void;
  rowSelected: Record<string, unknown>;
  setRowSelected: (rowSelected: Record<string, unknown>) => void;
}

const initialFilterState: AccountManagementFilter = {
  search: '',
  sortOrder: 'asc',
  size: 10,
  page: 1,
};

export const useAccountManagementStore = create<AccountManagementStore>((set, get, api) => ({
  ...createFilterStore<AccountManagementFilter>(initialFilterState)(set, get, api),
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
  isOpenModalDelete: false,
  setIsOpenModalDelete: (isOpenModalDelete) => set({ isOpenModalDelete: isOpenModalDelete }),
  rowSelected: {},
  setRowSelected: (rowSelected) => set({ rowSelected: rowSelected }),
}));
