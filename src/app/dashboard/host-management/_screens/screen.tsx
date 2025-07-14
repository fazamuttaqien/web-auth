'use client';

import { Button } from '@/components/atoms/button';
import { Card } from '@/components/molecules/card';
import PageHeader from '@/components/molecules/header/page-header';
import { Plus } from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import { getColumns } from '../_components/column';
import { useFetchHostManagement, useMutationDeleteHost } from '@/services/host-management/action';
import HostManagementFilter from '../_components/filter';
import { ApiResponse, HostManagementType } from '@/types/type';
import ModalHostFormEdit from '../_components/form/modal-host-form-edit';
import { useHostManagementStore } from '@/store/host/use-host-management-store';
import { AdvancedDataTable } from '@/components/organisms/advanced-data-table';
import EmptyData from '../_components/empty-data';
import { Modal } from '@/components/molecules/modal/modal';
import { HOST_LIST_PAGE } from '../_constant';
import { useToast } from '@/hooks/use-toast';

const HostManagementScreen = () => {
  const { filter, setFilter } = useHostManagementStore();
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [rowSelected, setRowSelected] = useState<Record<string, unknown>>({});
  const [isDetailMode, setIsDetailMode] = useState(false);
  const [isOpenModalDelete, setIsOPenModalDelete] = useState(false);
  const { toast } = useToast();

  const params = {
    sort_by: 'name', //hardcoded
    limit: filter?.size ?? 10,
    sort_order: filter?.sortOrder ?? 'asc',
    page: filter?.page ?? 1,
    search: filter?.search ?? '',
  };

  const columns = useMemo(
    () =>
      getColumns(
        (row) => {
          setRowSelected(row);
          setIsDetailMode(false);
          setIsOpenModal(true);
        },
        (row) => {
          setRowSelected(row);
          setIsOPenModalDelete(true);
        },
      ),

    [],
  );

  const { data, isLoading, isError, isRefetching } =
    useFetchHostManagement<ApiResponse<HostManagementType[] | []>>(params);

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

  const formReset = () => {
    setRowSelected({});
    setIsDetailMode(false);
  };

  const handleOpenAddModal = () => {
    formReset();
    setIsOpenModal(true);
  };
  const handleCloseModal = () => {
    setIsOpenModal(false);
  };

  const handleCloseModalDelete = () => {
    setIsOPenModalDelete(false);
    setRowSelected({});
  };

  const mutationDelete = useMutationDeleteHost();

  const handleDeleteHost = async () => {
    try {
      if (rowSelected) {
        await mutationDelete.mutateAsync({ id: rowSelected.id as string });
        toast({
          variant: 'success',
          title: HOST_LIST_PAGE.TOAST.DELETE.SUCCESS.title,
          description: HOST_LIST_PAGE.TOAST.DELETE.SUCCESS.description,
        });
        // this will include reset state too
        handleCloseModalDelete();
      }
    } catch (err) {
      console.error(err, 'Error delete host');
      toast({
        variant: 'destructive',
        title: HOST_LIST_PAGE.TOAST.DELETE.ERROR.title,
        description: HOST_LIST_PAGE.TOAST.DELETE.ERROR.description,
      });
    }
  };

  const dataResponse: HostManagementType[] = data?.data?.length ? data.data : [];

  return (
    <>
      <Card className="p-6 flex flex-col gap-6">
        <PageHeader title={HOST_LIST_PAGE.HEADER.title} description={HOST_LIST_PAGE.HEADER.desc}>
          <Button variant="primary" onClick={handleOpenAddModal}>
            <Plus />
            New Host
          </Button>
        </PageHeader>

        <AdvancedDataTable
          data={dataResponse}
          columns={columns}
          filter={(table) => (
            <HostManagementFilter table={table} totalData={normalizedPagination?.total} />
          )}
          isLoading={isLoading}
          isRefetching={isRefetching}
          isError={isError}
          customEmpty={<EmptyData columns={columns} />}
          pagination={normalizedPagination}
        />
      </Card>
      <ModalHostFormEdit
        isDetailMode={isDetailMode}
        rowSelected={rowSelected}
        isOpenModal={isOpenModal}
        handleCloseModal={handleCloseModal}
      />
      <Modal
        title={HOST_LIST_PAGE.MODAL.DELETE.title}
        description={HOST_LIST_PAGE.MODAL.DELETE.desc}
        isOpen={isOpenModalDelete}
        onClose={handleCloseModalDelete}
      >
        <div className="flex w-full justify-end space-x-2 pt-6">
          <Button size="sm" variant="secondary" onClick={handleCloseModalDelete}>
            Cancel
          </Button>
          <Button
            size="sm"
            variant="destructive"
            disabled={mutationDelete.isPending}
            onClick={handleDeleteHost}
          >
            Yes, I&apos;m Sure
          </Button>
        </div>
      </Modal>
    </>
  );
};

export default HostManagementScreen;
