'use client';
import { Button } from '@/components/atoms/button';
import PageHeader from '@/components/molecules/header/page-header';
import { ApiResponse, UserType } from '@/types/type';
import { Plus } from 'lucide-react';

import { AdvancedDataTable } from '@/components/organisms/advanced-data-table';
import { getColumns } from '../_components/table/column';
import UserManagementFilter from '../_components/table/filter';
import { Card } from '@/components/molecules/card';
import EmptyData from '../_components/table/empty-data';
import { useAccountManagementStore } from '@/store/use-account-management-store';
import { Modal } from '@/components/molecules/modal/modal';
import { useEffect, useMemo, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { useFetchUser, useMutationDeleteUser } from '@/services/user-management/action';
import { USER_LIST_PAGE } from '../_constant';

export default function UserManagementScreen() {
  const { filter, setFilter } = useAccountManagementStore();
  const [rowSelected, setRowSelected] = useState<Record<string, unknown>>({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { toast } = useToast();

  const params = {
    sort_by: 'username', //hardcoded
    limit: filter?.size ?? 10,
    sort_order: filter?.sortOrder ?? 'asc',
    page: filter?.page ?? 1,
    search: filter?.search ?? '',
  };
  const { data, isLoading, isError, isRefetching } =
    useFetchUser<ApiResponse<UserType[] | []>>(params);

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

  const dataResponse: UserType[] = data?.data?.length ? data.data : [];
  const mutationDelete = useMutationDeleteUser();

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

  const handleDeleteAccount = async () => {
    try {
      if (rowSelected) {
        await mutationDelete.mutateAsync({ id: rowSelected.id as string });
        toast({
          variant: 'success',
          title: 'Deleted Successfully',
          description: 'The user and its related data have been removed.',
        });
      }
    } catch (err) {
      console.error(err, 'Error delete user');
      toast({
        variant: 'destructive',
        title: 'Failed to Delete user',
        description: 'An error occurred while deleting the user. Please try again.',
      });
    } finally {
      handleCloseModal();
    }
  };

  return (
    <>
      <Card className="p-5">
        <PageHeader title={USER_LIST_PAGE.HEADER.title} description={USER_LIST_PAGE.HEADER.desc}>
          <Link href={`/dashboard/user-management/create`}>
            <Button variant="primary" className="font-semibold">
              <Plus />
              New User
            </Button>
          </Link>
        </PageHeader>
        <div className="grid gird-cols-1  gap-4 mt-5 h-full">
          <div className="col-span-full ">
            <Card className="p-4">
              <PageHeader
                className="mb-3"
                title={`${USER_LIST_PAGE.TABLE.title}`}
                description={USER_LIST_PAGE.TABLE.desc}
              ></PageHeader>
              <AdvancedDataTable
                data={dataResponse ?? []}
                columns={columns}
                filter={(table) => (
                  <UserManagementFilter
                    table={table}
                    totalData={normalizedPagination?.total ?? 0}
                  />
                )}
                isLoading={isLoading}
                isRefetching={isRefetching}
                isError={isError}
                customEmpty={<EmptyData columns={columns} />}
                pagination={normalizedPagination}
              />
              <Modal
                title={USER_LIST_PAGE.MODAL.DELETE.title}
                description={USER_LIST_PAGE.MODAL.DELETE.desc}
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
                    onClick={handleDeleteAccount}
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
