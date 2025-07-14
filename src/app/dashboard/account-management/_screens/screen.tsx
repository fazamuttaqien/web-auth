'use client';
import { Button } from '@/components/atoms/button';
import PageHeader from '@/components/molecules/header/page-header';
import { useFetchAccount, useMutationDeleteAccount } from '@/services/account-management/action';
import { AccountType, ApiResponse } from '@/types/type';
import { Plus } from 'lucide-react';
import { AdvancedDataTable } from '@/components/organisms/advanced-data-table';
import { getColumns } from '../_components/table/column';
import AccountManagementFilter from '../_components/table/filter';
import { Card } from '@/components/molecules/card';
import EmptyData from '../_components/table/empty-data';
import { useAccountManagementStore } from '@/store/use-account-management-store';
import { Modal } from '@/components/molecules/modal/modal';
import { useEffect, useMemo, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { ACCOUNT_LIST_PAGE } from '../constant';

export default function AccountManagementScreen() {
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
    useFetchAccount<ApiResponse<AccountType[] | []>>(params);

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

  const dataResponse: AccountType[] = data?.data?.length ? data.data : [];
  const mutationDelete = useMutationDeleteAccount();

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
          title: ACCOUNT_LIST_PAGE.TOAST.DELETE.SUCCESS.title,
          description: ACCOUNT_LIST_PAGE.TOAST.DELETE.SUCCESS.description,
        });
      }
    } catch (err) {
      console.error(err, 'Error delete account');
      toast({
        variant: 'destructive',
        title: ACCOUNT_LIST_PAGE.TOAST.DELETE.ERROR.title,
        description: ACCOUNT_LIST_PAGE.TOAST.DELETE.ERROR.description,
      });
    } finally {
      handleCloseModal();
    }
  };

  return (
    <>
      <PageHeader
        title={ACCOUNT_LIST_PAGE.HEADER.title}
        description={ACCOUNT_LIST_PAGE.HEADER.desc}
      >
        <Link href={`/dashboard/account-management/create`}>
          <Button variant="primary" className="font-semibold">
            <Plus />
            New Account
          </Button>
        </Link>
      </PageHeader>
      <Card className="p-4 mt-5">
        <PageHeader
          className="mb-3"
          title={ACCOUNT_LIST_PAGE.TABLE.title}
          description={ACCOUNT_LIST_PAGE.TABLE.desc}
        />
        <AdvancedDataTable
          data={dataResponse}
          columns={columns}
          filter={(table) => <AccountManagementFilter table={table} />}
          isLoading={isLoading}
          isRefetching={isRefetching}
          isError={isError}
          customEmpty={<EmptyData columns={columns} />}
          pagination={normalizedPagination}
        />
        <Modal
          title={ACCOUNT_LIST_PAGE.MODAL.DELETE.title}
          description={ACCOUNT_LIST_PAGE.MODAL.DELETE.desc}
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
    </>
  );
}
