'use client';
import PageHeader from '@/components/molecules/header/page-header';
import { HOST_MENU_DELETE, HOST_MENU_PAGE } from '../_constant';
import { Button } from '@/components/atoms/button';
import { Plus } from 'lucide-react';
import {
  useFetchHostMenuManagement,
  useMutationDeleteHostMenu,
} from '@/services/host-menu-management/action';
import { useParams } from 'next/navigation';
import { useHostMenuManagementStore } from '@/store/host/use-host-menu-management-store';
import { ApiResponse, HostMenuType } from '@/types/type';
import { AdvancedDataTable } from '@/components/organisms/advanced-data-table';
import { useEffect, useMemo, useState } from 'react';
import { getColumns } from '../_components/table/column';
import { useToast } from '@/hooks/use-toast';
import EmptyData from '../_components/table/empty-data';
import ModalHostMenuDelete from '../_components/modal-host-menu-delete';
import ModalHostMenuFormEdit from '../_components/form/modal-host-menu-form-edit';
import HostMenuManagementFilter from '../_components/table/filter';

export function HostMenuTableScreen() {
  const { id } = useParams();
  const { filter, setFilter } = useHostMenuManagementStore();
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

  const normalizedId = typeof id === 'string' ? id : String(id);
  const params = {
    host_id: normalizedId,
    sort_by: 'name', //hardcoded
    limit: filter?.size ?? 10,
    sort_order: filter?.sortOrder ?? 'asc',
    page: filter?.page ?? 1,
    search: filter?.search ?? '',
  };

  const { data, isLoading, isRefetching, isError } =
    useFetchHostMenuManagement<ApiResponse<HostMenuType[] | []>>(params);
  const dataResponse: HostMenuType[] = data?.data?.length ? data.data : [];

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
  const mutationDelete = useMutationDeleteHostMenu();

  const handleDeleteHostMenu = async () => {
    try {
      if (rowSelected) {
        await mutationDelete.mutateAsync({ id: rowSelected.id as string });
        toast({
          variant: 'success',
          title: HOST_MENU_DELETE.MODAL.SUCCESS.title,
          description: HOST_MENU_DELETE.MODAL.SUCCESS.description,
        });
      }
    } catch (err) {
      console.error(err, 'Error delete host menu');
      toast({
        variant: 'destructive',
        title: HOST_MENU_DELETE.MODAL.ERROR.title,
        description: HOST_MENU_DELETE.MODAL.ERROR.description,
      });
    } finally {
      handleCloseModal('delete');
    }
  };
  return (
    <>
      <PageHeader title={HOST_MENU_PAGE.TABLE.title} description={HOST_MENU_PAGE.TABLE.desc}>
        <Button onClick={handleOpenAddModal} variant="primary" className="font-semibold">
          <Plus />
          New Menu
        </Button>
      </PageHeader>
      <div className="my-5">
        <AdvancedDataTable
          data={dataResponse}
          columns={columns}
          filter={(table) => <HostMenuManagementFilter table={table} />}
          isLoading={isLoading}
          isRefetching={isRefetching}
          isError={isError}
          customEmpty={<EmptyData columns={columns} />}
          pagination={normalizedPagination}
        />
      </div>
      <ModalHostMenuDelete
        isModalOpen={modal.isOpenDelete}
        handleCloseModal={() => handleCloseModal('delete')}
        rowSelected={rowSelected}
        handleDelete={handleDeleteHostMenu}
        isLoading={mutationDelete.isPending || mutationDelete.isSuccess}
      />
      <ModalHostMenuFormEdit
        isModalOpen={modal.isOpenEdit}
        handleCloseModal={() => handleCloseModal('edit')}
        rowSelected={rowSelected}
      />
    </>
  );
}
