'use client';
import { Button } from '@/components/atoms/button';
import { Plus, Trash2 } from 'lucide-react';
import { ApiResponse, HostActionType, HostEndpointType } from '@/types/type';
import { AdvancedDataTable } from '@/components/organisms/advanced-data-table';
import { useEffect, useMemo, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { getColumns } from '../../_components/table/action/column';
import { useHostActionManagementStore } from '@/store/host/use-host-action-management-store';
import { HOST_ACTION_DELETE, HOST_ACTION_PAGE } from '../../_constant';
import HostActionManagementFilter from '../../_components/table/action/filter';
import EmptyData from '../../_components/table/action/empty-data';
import ModalHostActionDelete from '../../_components/modal/modal-host-action-delete';
import ModalHostActionFormEdit from '../../_components/form/modal-host-action-form-edit';
import {
  useFetchHostActionManagement,
  useMutationDeleteHostAction,
} from '@/services/host-action-management/action';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/molecules/tooltip';
import { isEmpty } from 'lodash-es';

export function HostActionTableScreen() {
  const { filter, setFilter, rowSelectedEndpoint, setRowSelectedEndpoint } =
    useHostActionManagementStore();
  const [rowSelected, setRowSelected] = useState<Record<string, unknown>>({});

  const [modal, setModal] = useState({
    isOpenDelete: false,
    isOpenEdit: false,
    isOpenCreate: false,
    setIsOpenDelete: (isOpen: boolean) => setModal((prev) => ({ ...prev, isOpenDelete: isOpen })),
    setIsOpenEdit: (isOpen: boolean) => setModal((prev) => ({ ...prev, isOpenEdit: isOpen })),
    setIsOpenCreate: (isOpen: boolean) => setModal((prev) => ({ ...prev, isOpenCreate: isOpen })),
  });
  const { toast } = useToast();

  const params = {
    sort_by: 'name', //hardcoded
    limit: filter?.size ?? 10,
    sort_order: filter?.sortOrder ?? 'asc',
    page: filter?.page ?? 1,
    search: filter?.search ?? '',
    endpoint_id: filter?.endpoint_id ?? '',
  };

  const { data, isLoading, isRefetching, isError } =
    useFetchHostActionManagement<ApiResponse<HostActionType[] | []>>(params);

  // need to check if there is no endpoint_id (clicked endpoint row) will pass empty data => []
  const dataResponse: HostActionType[] = !filter?.endpoint_id
    ? []
    : data?.data?.length
      ? data.data
      : [];

  const columns = useMemo(
    () =>
      getColumns(
        (row) => {
          setRowSelected(row);
          setModal((prev) => ({ ...prev, isOpenEdit: true }));
        },
        (row) => {
          setRowSelected(row);
          setModal((prev) => ({ ...prev, isOpenDelete: true }));
        },
      ),
    [],
  );

  const handlePageChange = (newPage: number) => {
    setFilter((prev) => ({
      ...prev,
      page: newPage,
    }));
  };

  useEffect(() => {
    // reset the pagination into 1 every this page is mounted
    setFilter((prev) => ({
      ...prev,
      page: 1,
    }));
  }, [setFilter]);

  const normalizedPagination = {
    ...data?.pagination,
    onPageChange: handlePageChange,
  };

  const handleOpenAddModal = () => {
    setRowSelected({});
    modal.setIsOpenEdit(true);
  };

  const handleCloseModal = (type: 'delete' | 'edit') => {
    if (type === 'delete') {
      modal.setIsOpenDelete(false);
    } else if (type === 'edit') {
      modal.setIsOpenEdit(false);
    }
  };

  // action for delete
  const mutationDelete = useMutationDeleteHostAction();
  const handleDeleteHostAction = async () => {
    try {
      if (rowSelected) {
        await mutationDelete.mutateAsync({ id: rowSelected.id as string });
        toast({
          variant: 'success',
          title: HOST_ACTION_DELETE.MODAL.SUCCESS.title,
          description: HOST_ACTION_DELETE.MODAL.SUCCESS.description,
        });
      }
    } catch (err) {
      console.error(err, 'Error delete host menu');
      toast({
        variant: 'destructive',
        title: HOST_ACTION_DELETE.MODAL.ERROR.title,
        description: HOST_ACTION_DELETE.MODAL.ERROR.description,
      });
    } finally {
      handleCloseModal('delete');
    }
  };

  // reset filter action select
  const handleResetFilterAction = () => {
    // remove endpoint_id previous for reset
    setRowSelectedEndpoint({});
    setFilter((prev) => ({
      ...prev,
      endpoint_id: '',
    }));
  };
  return (
    <>
      {/* need to custom the page header component but i think better to direct code the component instead of create another component :) */}
      <header className="header-page flex justify-between items-center">
        <div className="flex flex-col">
          <h4 className="text-lg font-semibold flex items-center gap-2">
            {HOST_ACTION_PAGE.TABLE.title}
            {!isEmpty(rowSelectedEndpoint) && (
              <span className="flex items-center gap-1 max-w-xs truncate">
                -&nbsp;
                <span className="truncate">{(rowSelectedEndpoint as HostEndpointType).value}</span>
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
        </div>
        <Button onClick={handleOpenAddModal} variant="primary" className="font-semibold">
          <Plus />
          New Action
        </Button>
      </header>
      <div className="my-5">
        <AdvancedDataTable
          data={dataResponse}
          columns={columns}
          filter={(table) => <HostActionManagementFilter table={table} />}
          isLoading={isLoading}
          isRefetching={isRefetching}
          isError={isError}
          customEmpty={<EmptyData columns={columns} />}
          pagination={normalizedPagination}
        />
      </div>
      <ModalHostActionDelete
        isModalOpen={modal.isOpenDelete}
        handleCloseModal={() => handleCloseModal('delete')}
        rowSelected={rowSelected}
        handleDelete={handleDeleteHostAction}
        isLoading={mutationDelete.isPending}
      />
      <ModalHostActionFormEdit
        isModalOpen={modal.isOpenEdit}
        handleCloseModal={() => handleCloseModal('edit')}
        rowSelected={rowSelected}
      />
    </>
  );
}
