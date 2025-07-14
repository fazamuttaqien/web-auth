'use client';

import { ApiResponse, RequestExportType } from '@/types/type';
import { AdvancedDataTable } from '@/components/organisms/advanced-data-table';
import { getColumns } from '../_components/table/column';
import { Card } from '@/components/molecules/card';
import EmptyData from '../_components/table/empty-data';
import { useEffect, useMemo } from 'react';
import DataRequestExportFilter from '../_components/table/filter';
import PageHeader from '@/components/molecules/header/page-header';
import { DATA_REQUEST_EXPORT_PAGE } from '../_constant';
import { useFetchRequestExport } from '@/services/data-request-export/action';
import { useRequestExportStore } from '@/store/use-data-request-export-store';

export default function DataRequestExportScreen() {
  const { filter, setFilter } = useRequestExportStore();

  const params = {
    page: filter?.page ?? 1,
    size: filter?.size ?? 10,
    sort_order: filter?.sort_order ?? 'asc',
    sort_by: filter?.sort_by ?? 'username',
    keyword: filter?.keyword ?? '',
    ...(filter?.start_date && { start_date: filter.start_date }),
    ...(filter?.end_date && { end_date: filter.end_date }),
  };
  const { data, isLoading, isError, isRefetching } =
    useFetchRequestExport<ApiResponse<RequestExportType[] | []>>(params);

  const handlePageChange = (newPage: number) => {
    setFilter((prev) => ({
      ...prev,
      page: newPage,
    }));
  };

  const normalizedPagination = {
    ...data?.pagination,
    onPageChange: handlePageChange,
  };

  useEffect(() => {
    setFilter((prev) => ({
      ...prev,
      page: 1,
    }));
  }, [setFilter]);

  const dataResponse: RequestExportType[] = data?.data?.length ? data.data : [];

  const columns = useMemo(() => getColumns(), []);

  return (
    <>
      <Card className="p-5">
        <PageHeader
          title={DATA_REQUEST_EXPORT_PAGE.HEADER.title}
          description={DATA_REQUEST_EXPORT_PAGE.HEADER.desc}
        />
        <div className="grid grid-cols-1 gap-4 mt-5 h-full">
          <div className="col-span-full">
            <AdvancedDataTable
              data={dataResponse ?? []}
              columns={columns}
              filter={() => (
                // <DataRequestExportFilter totalData={normalizedPagination?.total ?? 0} />
                <DataRequestExportFilter />
              )}
              isLoading={isLoading}
              isRefetching={isRefetching}
              isError={isError}
              customEmpty={<EmptyData columns={columns} />}
              pagination={normalizedPagination}
            />
          </div>
        </div>
      </Card>
    </>
  );
}
