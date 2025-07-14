'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

import { useRouter } from 'next/navigation';
import { z } from 'zod';

import { Button } from '@/components/atoms/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/organisms/form';
import { Input } from '@/components/atoms/input';
import { InputSelect, InputSelectTrigger } from '@/components/molecules/select-search';
import { Modal } from '@/components/molecules/modal/modal';

import { useToast } from '@/hooks/use-toast';
import { useFetchHostManagementInfinite } from '@/services/host-management/action';

import { HostManagementType, RoleManagementType } from '@/types/type';
import { RoleSchema } from '@/schemas/role/role-schema';
import { ROLE_ADD_PAGE, ROLE_EDIT_PAGE } from '../../../_constant';
import RoleSkeletonForm from '../skeleton-form';
import useDebouncedState from '@/hooks/use-debouce';
import { useMutationAddRole, useMutationUpdateRole } from '@/services/role-management/action';

type RoleFormValue = z.infer<typeof RoleSchema>;

type ExtendedRoleFormValue = RoleFormValue & RoleManagementType;

type RoleFormProps = {
  defaultValues?: Partial<ExtendedRoleFormValue>;
  roleId?: string;
  isLoadingDetail?: boolean;
  isReadOnly?: boolean;
  isAddForm?: boolean;
};

export default function RoleFormEdit({
  defaultValues,
  roleId,
  isAddForm,
  ...props
}: RoleFormProps) {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchHostValue, debounceHostValue, setSearchHostValue] = useDebouncedState('', 500);
  const { toast } = useToast();

  const form = useForm<ExtendedRoleFormValue>({
    resolver: zodResolver(RoleSchema),
    defaultValues: {
      role_name: '',
      host: '',
    },
  });

  const { reset, formState } = form;

  useEffect(() => {
    if (defaultValues) {
      reset({
        role_name: defaultValues?.name ?? '',
        host: String(defaultValues?.host_id) ?? '',
      });
    }
  }, [defaultValues, reset]);

  const handleHostSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchHostValue(value);
  };

  const params = {
    search: debounceHostValue,
    limit: 100,
  };

  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useFetchHostManagementInfinite<HostManagementType>(params);

  const allHosts = data?.pages.flatMap((page) => page?.data) ?? [];

  const convertedHostsOption = allHosts?.map((host) => ({
    value: String(host.id),
    label: host.name,
  }));
  // end host behaviour function and hooks

  const mutationUpdate = useMutationUpdateRole();
  const mutationAdd = useMutationAddRole();

  const MODAL_CONFIRM_TITLE = isAddForm
    ? ROLE_ADD_PAGE.MODAL.CONFIRM.title
    : ROLE_EDIT_PAGE.MODAL.CONFIRM.title;

  const MODAL_CONFIRM_DESC = isAddForm
    ? ROLE_ADD_PAGE.MODAL.CONFIRM.desc
    : ROLE_EDIT_PAGE.MODAL.CONFIRM.desc;

  const onSubmit = async (data: RoleFormValue) => {
    try {
      const payload = {
        host_id: Number(data.host),
        name: data.role_name,
      };
      if (roleId) {
        await mutationUpdate.mutateAsync({ id: roleId, params: payload });
      } else {
        const response = await mutationAdd.mutateAsync(payload);

        if (response?.data.success) {
          const { data } = response.data;
          router.push(`/dashboard/role-management/edit/${data.id}`);
        }
      }
      toast({
        variant: 'success',
        title: `${roleId ? 'Updated' : 'Added'}  Successfully`,
        description: `The role has been ${roleId ? 'updated' : 'added'} successfully.`,
      });
    } catch (error) {
      console.error('Error during add role:', error);
      toast({
        variant: 'destructive',
        title: 'Updated Failed',
        description: `There was an error ${roleId ? 'updating' : 'adding'} the role. Please try again.`,
      });
    }
  };

  const handleBackNavigate = () => {
    router.push('/dashboard/role-management');
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  return (
    <>
      {props.isLoadingDetail ? (
        <RoleSkeletonForm />
      ) : (
        <div>
          {/* <LoaderBackdrop /> */}
          <Form {...form}>
            <form className="w-full space-y-5">
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="role_name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Role Name</FormLabel>
                        <FormControl>
                          <Input
                            type="text"
                            placeholder="Enter your Role Name..."
                            disabled={
                              mutationAdd.isPending || mutationUpdate.isPending || props.isReadOnly
                            }
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="host"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Select Host Name </FormLabel>
                        <FormControl>
                          <InputSelect
                            {...field}
                            disabled={roleId ? true : false}
                            options={!isLoading ? convertedHostsOption : []}
                            value={field.value}
                            onValueChange={(v) => {
                              field.onChange(v);
                            }}
                            clearable
                            manualSearch={true}
                            onSearch={handleHostSearchChange}
                            searchQuery={searchHostValue}
                            isLoading={isLoading}
                            fetchNextPage={fetchNextPage}
                            hasNextPage={hasNextPage}
                            isFetchingNextPage={isFetchingNextPage}
                          >
                            {(provided) => (
                              <InputSelectTrigger
                                {...provided}
                                selectedValue={mutationUpdate.isSuccess ? '' : String(field.value)}
                              />
                            )}
                          </InputSelect>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            </form>
          </Form>
          {!props.isReadOnly && (
            <div className="flex justify-end my-5">
              <div className="flex gap-2">
                <Button
                  variant="outline-default"
                  className="ml-auto px-7"
                  type="button"
                  onClick={handleBackNavigate}
                >
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  disabled={
                    roleId ? !formState.isDirty || mutationUpdate.isPending : mutationAdd.isPending
                  }
                  className="ml-auto font-semibold px-7"
                  type="button"
                  onClick={handleOpenModal}
                >
                  Save
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      <Modal
        title={MODAL_CONFIRM_TITLE}
        description={MODAL_CONFIRM_DESC}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      >
        <div className="flex w-full justify-end space-x-2 pt-6">
          <Button size="sm" variant="secondary" onClick={handleCloseModal}>
            Cancel
          </Button>
          <Button
            size="sm"
            variant="primary"
            disabled={mutationAdd.isPending || mutationUpdate.isPending}
            onClick={async () => {
              await form.handleSubmit(async (data) => {
                await onSubmit(data);
                handleCloseModal();
              })();

              handleCloseModal();
            }}
          >
            Save
          </Button>
        </div>
      </Modal>
    </>
  );
}
