'use client';
import PageHeader from '@/components/molecules/header/page-header';
import { Button } from '@/components/atoms/button';
import { Plus } from 'lucide-react';
import { useParams } from 'next/navigation';
import { ApiResponse, HostEndpointType, HostManagementType } from '@/types/type';
import { AdvancedDataTable } from '@/components/organisms/advanced-data-table';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { HOST_ENDPOINT_DELETE, HOST_ENDPOINT_PAGE } from '../../_constant';

import { useHostEndpointManagementStore } from '@/store/host/use-host-endpoint-management-store';

import { getColumns } from '../../_components/table/endpoint/column';
import ModalHostEndpointDelete from '../../_components/modal/modal-host-endpoint-delete';
import ModalHostEndpointFormEdit from '../../_components/form/modal-host-endpoint-form-edit';
import EmptyData from '../../_components/table/endpoint/empty-data';
import HostEndpointManagementFilter from '../../_components/table/endpoint/filter';
import {
  useFetchHostEndpointManagement,
  useMutationDeleteHostEndpoint,
} from '@/services/host-endpoint-management/action';
import { useFetchHostManagementById } from '@/services/host-management/action';
import { useClipboardCopy } from '@/hooks/use-clipboard-copy';
import { useHostActionManagementStore } from '@/store/host/use-host-action-management-store';

export function HostEndpointTableScreen() {
  const { id, host_menu_id } = useParams();
  const { filter, setFilter } = useHostEndpointManagementStore();
  const {
    setFilter: setFilterAction,
    setRowSelectedEndpoint,
    rowSelectedEndpoint,
  } = useHostActionManagementStore();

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
  const { copyToClipboard } = useClipboardCopy();

  const normalizedId = typeof id === 'string' ? id : String(id);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const normalizedHostMenuId =
    typeof host_menu_id === 'string' ? host_menu_id : String(host_menu_id);

  const paramsEndpoint = {
    module_id: normalizedHostMenuId,
    sort_by: 'value', //hardcoded
    limit: filter?.size ?? 10,
    sort_order: filter?.sortOrder ?? 'asc',
    page: filter?.page ?? 1,
    search: filter?.search ?? '',
  };

  const { data: hostDataId } =
    useFetchHostManagementById<ApiResponse<HostManagementType>>(normalizedId);

  const hostUrl = hostDataId?.data.value;
  const { data, isLoading, isRefetching, isError } =
    useFetchHostEndpointManagement<ApiResponse<HostEndpointType[] | []>>(paramsEndpoint);
  const dataResponse: HostEndpointType[] = data?.data?.length ? data.data : [];

  const handleEditClick = useCallback((row: HostEndpointType) => {
    setRowSelected(row);
    setModal((prev) => ({ ...prev, isOpenEdit: true }));
  }, []);

  const handleDeleteClick = useCallback((row: HostEndpointType) => {
    setRowSelected(row);
    setModal((prev) => ({ ...prev, isOpenDelete: true }));
  }, []);

  const columns = useMemo(
    () => getColumns(handleEditClick, handleDeleteClick, hostUrl, copyToClipboard),
    [handleEditClick, handleDeleteClick, hostUrl, copyToClipboard],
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
  const mutationDelete = useMutationDeleteHostEndpoint();

  const handleDeleteHostEndpoint = async () => {
    try {
      if (rowSelected) {
        await mutationDelete.mutateAsync({ id: rowSelected.id as string });
        toast({
          variant: 'success',
          title: HOST_ENDPOINT_DELETE.MODAL.SUCCESS.title,
          description: HOST_ENDPOINT_DELETE.MODAL.SUCCESS.description,
        });
      }
    } catch (err) {
      console.error(err, 'Error delete host endpoint');
      toast({
        variant: 'destructive',
        title: HOST_ENDPOINT_DELETE.MODAL.ERROR.title,
        description: HOST_ENDPOINT_DELETE.MODAL.ERROR.description,
      });
    } finally {
      handleCloseModal('delete');
    }
  };
  return (
    <>
      <PageHeader title={HOST_ENDPOINT_PAGE.TABLE.title}>
        <Button onClick={handleOpenAddModal} variant="primary" className="font-semibold">
          <Plus />
          New Endpoint
        </Button>
      </PageHeader>
      <div className="my-5">
        <AdvancedDataTable
          data={dataResponse}
          columns={columns}
          filter={(table) => <HostEndpointManagementFilter table={table} />}
          isLoading={isLoading}
          isRefetching={isRefetching}
          isError={isError}
          customEmpty={<EmptyData columns={columns} />}
          pagination={normalizedPagination}
          onRowClick={(row) => {
            setRowSelectedEndpoint(row);
            setFilterAction((prev) => ({ ...prev, endpoint_id: String(row.id) }));
          }}
          clickedRow={rowSelectedEndpoint as HostEndpointType}
        />
      </div>
      <ModalHostEndpointDelete
        isModalOpen={modal.isOpenDelete}
        handleCloseModal={() => handleCloseModal('delete')}
        rowSelected={rowSelected}
        handleDelete={handleDeleteHostEndpoint}
        isLoading={mutationDelete.isPending || mutationDelete.isSuccess}
      />
      <ModalHostEndpointFormEdit
        isModalOpen={modal.isOpenEdit}
        handleCloseModal={() => handleCloseModal('edit')}
        rowSelected={rowSelected}
      />
    </>
  );
}
