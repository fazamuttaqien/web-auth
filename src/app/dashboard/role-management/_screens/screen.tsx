'use client';
import { Button } from '@/components/atoms/button';
import PageHeader from '@/components/molecules/header/page-header';
import { ApiResponse, HostManagementType, RoleManagementType } from '@/types/type';
import { Plus, Trash2 } from 'lucide-react';

import { AdvancedDataTable } from '@/components/organisms/advanced-data-table';
import { getColumns } from '../_components/table/column';
import { Card } from '@/components/molecules/card';
import EmptyData from '../_components/table/empty-data';
import { Modal } from '@/components/molecules/modal/modal';
import { useEffect, useMemo, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import HostNameWidget from '../../_components/host-name-widget';
import { isEmpty } from 'lodash-es';
import { useFetchRoleManagement, useMutationDeleteRole } from '@/services/role-management/action';
import RoleManagementFilter from '../_components/table/filter';
import { ROLE_LIST_PAGE } from '../_constant';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useRoleManagementStore } from '@/store/use-role-management-store';

export default function RoleManagementScreen() {
  const { filter, setFilter, rowSelectedHost, setRowSelectedHost } = useRoleManagementStore();
  const [rowSelected, setRowSelected] = useState<Record<string, unknown>>({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { toast } = useToast();

  const params = {
    sort_by: 'name', //hardcoded
    limit: filter?.size ?? 10,
    sort_order: filter?.sortOrder ?? 'asc',
    page: filter?.page ?? 1,
    search: filter?.search ?? '',
    host_id: (rowSelectedHost?.id as string) ?? '',
  };
  const { data, isLoading, isError, isRefetching } =
    useFetchRoleManagement<ApiResponse<RoleManagementType[] | []>>(params);

  const handleSelectedHost = (host: HostManagementType) => {
    setRowSelectedHost(host);
    setFilter((prev) => ({
      ...prev,
      host_id: host.id,
    }));
  };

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

  const dataResponse: RoleManagementType[] = data?.data?.length ? data.data : [];
  const mutationDelete = useMutationDeleteRole();

  const columns = useMemo(
    () =>
      getColumns((row) => {
        setRowSelected(row);
        setIsModalOpen(true);
      }),
    [],
  );

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setRowSelected({});
  };

  const handleDeleteRole = async () => {
    try {
      if (rowSelected) {
        await mutationDelete.mutateAsync({ id: rowSelected.id as string });
        toast({
          variant: 'success',
          title: ROLE_LIST_PAGE.TOAST.DELETE.SUCCESS.title,
          description: ROLE_LIST_PAGE.TOAST.DELETE.SUCCESS.description,
        });
      }
    } catch (err) {
      console.error(err, 'Error delete role');
      toast({
        variant: 'destructive',
        title: ROLE_LIST_PAGE.TOAST.DELETE.ERROR.title,
        description: ROLE_LIST_PAGE.TOAST.DELETE.ERROR.description,
      });
    } finally {
      handleCloseModal();
    }
  };

  const handleResetFilterAction = () => {
    setRowSelectedHost({});
    setFilter((prev) => ({
      ...prev,
      host_id: '',
    }));
  };

  return (
    <>
      <Card className="p-5">
        <PageHeader title={ROLE_LIST_PAGE.HEADER.title} description={ROLE_LIST_PAGE.HEADER.desc}>
          <Link href={`/dashboard/role-management/create`}>
            <Button variant="primary" className="font-semibold">
              <Plus />
              New Role
            </Button>
          </Link>
        </PageHeader>
        <div className="grid gird-cols-1 md:grid-cols-3 gap-4 mt-5 h-full">
          <Card className="p-4 col-span-full md:col-span-1">
            <HostNameWidget handleSelectHost={handleSelectedHost} />
          </Card>
          <div className="col-span-full md:col-span-2">
            <Card className="p-4">
              <header className="header-page flex justify-between items-center">
                <div className="flex flex-col">
                  <h4 className="text-lg font-semibold flex items-center gap-2">
                    {ROLE_LIST_PAGE.TABLE.title}
                    {!isEmpty(rowSelectedHost) && (
                      <span className="flex items-center gap-1 max-w-xs truncate">
                        -&nbsp;
                        <span className="truncate">
                          {(rowSelectedHost as RoleManagementType).name}
                        </span>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                onClick={handleResetFilterAction}
                                variant="icon"
                                size="sm"
                                className="text-destructive"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Clear selection</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </span>
                    )}
                  </h4>
                  <p className="text-sm text-muted-foreground">{ROLE_LIST_PAGE.TABLE.desc}</p>
                </div>
              </header>
              <AdvancedDataTable
                data={rowSelectedHost ? dataResponse : []}
                columns={columns}
                filter={(table) => (
                  <RoleManagementFilter
                    table={table}
                    isSelectedHost={!isEmpty(rowSelectedHost)}
                    totalData={normalizedPagination?.total ?? 0}
                  />
                )}
                isLoading={isLoading}
                isRefetching={isRefetching}
                isError={isError}
                customEmpty={
                  <EmptyData isSelectedHost={isEmpty(rowSelectedHost)} columns={columns} />
                }
                pagination={isEmpty(rowSelectedHost) ? {} : normalizedPagination}
              />
              <Modal
                title={ROLE_LIST_PAGE.MODAL.DELETE.title}
                description={ROLE_LIST_PAGE.MODAL.DELETE.desc}
                isOpen={isModalOpen}
                onClose={handleCloseModal}
              >
                <div className="flex w-full justify-end space-x-2 pt-6">
                  <Button size="sm" variant="secondary" onClick={handleCloseModal}>
                    Cancel
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    disabled={mutationDelete.isPending}
                    onClick={handleDeleteRole}
                  >
                    Yes, I&apos;m Sure
                  </Button>
                </div>
              </Modal>
            </Card>
          </div>
        </div>
      </Card>
    </>
  );
}
