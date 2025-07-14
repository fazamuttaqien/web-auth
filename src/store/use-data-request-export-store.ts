import { create } from 'zustand';
import { createFilterStore, FilterState } from './common/use-filter-store';
import { RequestExportSortType } from '@/types/type';

interface ManagementFilter {
  keyword?: string;
  start_date?: string;
  end_date?: string;
  sort_order?: string;
  sort_by?: RequestExportSortType;
  size?: number | string;
  page?: number | string;
}

interface RequestExportStore extends FilterState<ManagementFilter> {
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  rowSelected: Record<string, unknown>;
  setRowSelected: (rowSelected: Record<string, unknown>) => void;
}

const initialFilterState: ManagementFilter = {
  keyword: '',
  start_date: '',
  end_date: '',
  sort_order: 'asc',
  sort_by: 'username',
  size: 10,
  page: 1,
};

export const useRequestExportStore = create<RequestExportStore>((set, get, api) => ({
  ...createFilterStore<ManagementFilter>(initialFilterState)(set, get, api),
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
  rowSelected: {},
  setRowSelected: (rowSelected) => set({ rowSelected: rowSelected }),
}));
