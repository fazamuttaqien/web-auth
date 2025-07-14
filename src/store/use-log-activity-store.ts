import { create } from 'zustand';
import { createFilterStore, FilterState } from './common/use-filter-store';
import { LogActivityModelType } from '@/types/type';

interface ManagementFilter {
  search?: string;
  sortOrder?: string;
  size?: number | string;
  page?: number | string;
  start_date?: string;
  end_date?: string;
  model?: LogActivityModelType;
}

interface LogActivityStore extends FilterState<ManagementFilter> {
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  isOpenModalDelete: boolean;
  setIsOpenModalDelete: (isOpenModalDelete: boolean) => void;
  rowSelected: Record<string, unknown>;
  setRowSelected: (rowSelected: Record<string, unknown>) => void;
}

const initialFilterState: ManagementFilter = {
  search: '',
  sortOrder: 'asc',
  size: 10,
  page: 1,
  start_date: '',
  end_date: '',
  // model: '',
};

export const useLogActivityStore = create<LogActivityStore>((set, get, api) => ({
  ...createFilterStore<ManagementFilter>(initialFilterState)(set, get, api),
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
  isOpenModalDelete: false,
  setIsOpenModalDelete: (isOpenModalDelete) => set({ isOpenModalDelete: isOpenModalDelete }),
  rowSelected: {},
  setRowSelected: (rowSelected) => set({ rowSelected: rowSelected }),
}));
