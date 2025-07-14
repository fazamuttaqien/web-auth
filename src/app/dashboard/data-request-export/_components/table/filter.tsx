import { Input } from '@/components/atoms/input';
import { ChangeEvent, useEffect, useState } from 'react';
import { FloatingSelect } from '@/components/atoms/floating-select';
import {
  ROW_FILTER_DATA,
  ROW_FILTER_REQUEST_EXPORT_MODULE,
  ROW_FILTER_SORT_COLUMN,
} from '@/constants/data';
import useDebouncedState from '@/hooks/use-debouce';
import { DateRangePicker } from '@/components/ui/date-picker-range';
import { formatDateLog } from '@/lib/utils';
import { useRequestExportStore } from '@/store/use-data-request-export-store';
import { RequestExportSortType } from '@/types/type';

const DataRequestExportFilter = () => {
  const { setFilter, filter } = useRequestExportStore();
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [filterType, setFilterType] = useState(filter.sort_by || 'username');

  const [inputValue, debouncedValue, setInputValue] = useDebouncedState('', 300);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
  };

  useEffect(() => {
    setFilter((prev) => ({ ...prev, keyword: debouncedValue, page: 1 }));
  }, [debouncedValue, setFilter]);

  const handleSortChange = (value: string) => {
    const sortBy = value === 'asc' ? 'start_date' : 'end_date';
    setFilter((prev) => ({ ...prev, sort_order: value, sort_by: sortBy as RequestExportSortType }));
  };

  const handleTypeChange = (value: string) => {
    setFilterType(value as RequestExportSortType);
    setFilter((prev) => ({ ...prev, sort_by: value as RequestExportSortType, page: 1 }));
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
          placeholder={`Search`}
          value={inputValue}
          onChange={handleInputChange}
          className="max-w-sm"
        />
        <div className="flex gap-3">
          <DateRangePicker onUpdate={handleDateRangeUpdate} align="start" locale="id" />
          <FloatingSelect
            value={filter.sort_by || 'username'}
            onChange={handleTypeChange}
            label="Sort By Column"
            options={ROW_FILTER_REQUEST_EXPORT_MODULE}
          />
          <FloatingSelect
            value={filter.sort_order as string}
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

export default DataRequestExportFilter;
