import { Input } from '@/components/atoms/input';
import { useEffect, useState } from 'react';
import { FloatingSelect } from '@/components/atoms/floating-select';
import { ROW_FILTER_DATA, ROW_FILTER_MODULE, ROW_FILTER_SORT_COLUMN } from '@/constants/data';
import useDebouncedState from '@/hooks/use-debouce';
import { useLogActivityStore } from '@/store/use-log-activity-store';
import { DateRangePicker } from '@/components/ui/date-picker-range';
import { LogActivityModelType } from '@/types/type';
import { formatDateLog } from '@/lib/utils';

interface FilterProps {
  totalData?: number;
}

const LogFilter = ({ totalData }: FilterProps) => {
  const { setFilter, filter } = useLogActivityStore();
  const [filterModule, setFilterModule] = useState('');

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
    setFilter((prev) => ({ ...prev, sortOrder: value }));
  };

  const handleModuleChange = (value: string) => {
    setFilterModule(value);
    setFilter((prev) => ({ ...prev, model: value as LogActivityModelType }));
  };
  const handleRowChange = (value: string | number) => {
    setFilter((prev) => ({ ...prev, size: value }));
  };

  const handleDateRangeUpdate = (values: {
    range: { from?: Date; to?: Date };
    rangeCompare?: { from?: Date; to?: Date };
  }) => {
    const { from, to } = values.range;

    setFilter((prev) => ({
      ...prev,
      start_date: from ? formatDateLog(from) : undefined,
      end_date: to ? formatDateLog(to) : undefined,
    }));
  };

  return (
    <>
      <div className="flex flex-col md:flex-row items-center justify-between gap-3">
        <Input
          placeholder={`Search of ${totalData ?? 0} Data`}
          value={inputValue}
          onChange={handleInputChange}
          className="max-w-sm"
        />
        <div className="flex gap-3">
          <DateRangePicker onUpdate={handleDateRangeUpdate} align="start" locale="id" />
          <FloatingSelect
            value={filterModule}
            onChange={handleModuleChange}
            label="Filter By"
            options={ROW_FILTER_MODULE}
          />
          <FloatingSelect
            value={filter.sortOrder as string}
            onChange={handleSortChange}
            label="Sort By"
            options={ROW_FILTER_SORT_COLUMN}
          />

          <FloatingSelect
            value={String(filter?.size)}
            onChange={handleRowChange}
            label="Rows per page"
            options={ROW_FILTER_DATA}
          />
        </div>
      </div>
    </>
  );
};

export default LogFilter;
