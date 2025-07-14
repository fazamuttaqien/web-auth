'use client';
import { ApiResponse, LogActivityType } from '@/types/type';
import { AdvancedDataTable } from '@/components/organisms/advanced-data-table';
import { getColumns } from '../_components/table/column';
import { Card } from '@/components/molecules/card';
import EmptyData from '../_components/table/empty-data';
import { useEffect, useMemo } from 'react';
import LogFilter from '../_components/table/filter';
import { useFetchLogActivity } from '@/services/log-activity/action';
import { useLogActivityStore } from '@/store/use-log-activity-store';
import PageHeader from '@/components/molecules/header/page-header';
import { LOG_ACTIVITY_PAGE } from '../_constant';
import ExportLogActivity from '../_components/table/export';

export default function LogActivityScreen() {
  const { filter, setFilter } = useLogActivityStore();

  const params = {
    sort_by: 'username', // hardcoded
    limit: filter?.size ?? 10,
    sort_order: filter?.sortOrder ?? 'asc',
    page: filter?.page ?? 1,
    search: filter?.search ?? '',
    ...(filter?.start_date && { start_date: filter.start_date }),
    ...(filter?.end_date && { end_date: filter.end_date }),
    ...(filter?.model && { model: filter.model }),
  };
  const { data, isLoading, isError, isRefetching } =
    useFetchLogActivity<ApiResponse<LogActivityType[] | []>>(params);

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
    // reset the pagination into 1 every this page is mounted
    setFilter((prev) => ({
      ...prev,
      page: 1,
    }));
  }, [setFilter]);

  const dataResponse: LogActivityType[] = data?.data?.length ? data.data : [];

  const columns = useMemo(() => getColumns(), []);

  return (
    <>
      <Card className="p-5">
        <PageHeader
          title={LOG_ACTIVITY_PAGE.HEADER.title}
          description={LOG_ACTIVITY_PAGE.HEADER.desc}
        >
          <ExportLogActivity />
        </PageHeader>
        <div className="grid grid-cols-1 gap-4 mt-5 h-full">
          <div className="col-span-full">
            <AdvancedDataTable
              data={dataResponse ?? []}
              columns={columns}
              filter={() => <LogFilter totalData={normalizedPagination?.total ?? 0} />}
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
