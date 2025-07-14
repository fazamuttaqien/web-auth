import { Input } from '@/components/atoms/input';
import { Table } from '@tanstack/react-table';
import { useEffect, useState } from 'react';
import { FloatingSelect } from '@/components/atoms/floating-select';
import { ROW_FILTER_DATA, ROW_FILTER_SORT_COLUMN } from '@/constants/data';
import useDebouncedState from '@/hooks/use-debouce';
import { useRoleManagementStore } from '@/store/use-role-management-store';

interface ServiceFilterProps<TData> {
  table: Table<TData>;
  totalData?: number;
  isSelectedHost?: boolean;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const RoleManagementFilter = <TData, _>({
  totalData,
  isSelectedHost,
}: ServiceFilterProps<TData>) => {
  const { setFilter } = useRoleManagementStore();
  const [filterSort, setFilterSort] = useState('');
  const [filterRow, setFilterRow] = useState('');

  const [inputValue, debouncedValue, setInputValue] = useDebouncedState('', 300);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
  };

  // usefull for set debounced search, need this to make it can apply debounce
  // reset to page 1 every search
  useEffect(() => {
    setFilter((prev) => ({ ...prev, search: debouncedValue, page: 1 }));
  }, [debouncedValue, setFilter]);

  const handleSortChange = (value: string) => {
    setFilterSort(value);
    setFilter((prev) => ({ ...prev, sortOrder: value }));
  };

  const handleRowChange = (value: string | number) => {
    setFilterRow(value.toString());
    setFilter((prev) => ({ ...prev, size: value }));
  };

  return (
    <>
      <div className="flex flex-col md:flex-row items-center justify-between gap-3">
        <Input
          placeholder={`Search of ${isSelectedHost ? totalData : 0} Data`}
          value={inputValue}
          onChange={handleInputChange}
          className="max-w-sm"
        />
        <div className="flex gap-3">
          <FloatingSelect
            value={filterSort}
            onChange={handleSortChange}
            label="Sort By"
            options={ROW_FILTER_SORT_COLUMN}
          />
          <FloatingSelect
            value={filterRow}
            onChange={handleRowChange}
            label="Rows per page"
            options={ROW_FILTER_DATA}
          />
        </div>
      </div>
    </>
  );
};

export default RoleManagementFilter;
