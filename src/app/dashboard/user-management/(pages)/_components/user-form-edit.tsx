'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useMemo, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';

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
import { UserUpdateSchema } from '@/schemas/user/user-schema';
import { InputSelect, InputSelectTrigger } from '@/components/molecules/select-search';
import { Modal } from '@/components/molecules/modal/modal';

import { useToast } from '@/hooks/use-toast';
import useDebouncedState from '@/hooks/use-debouce';
import { useFetchRoleManagementInfinite } from '@/services/role-management/action';
import { useFetchHostManagementInfinite } from '@/services/host-management/action';
import { useMutationUpdateUser } from '@/services/user-management/action';

import { HostManagementType, RoleManagementType, RoleUserType, SelectOption } from '@/types/type';
import UserSkeletonForm from './skeleton-form';
import { USER_EDIT_PAGE } from '../../_constant';
import { extractErrorMessage } from '@/lib/utils';

type UserFormValue = z.infer<typeof UserUpdateSchema>;

type ExtendedUserFormValue = UserFormValue & {
  role_id?: string[];
  role_selected?: SelectOption;
  role_name?: string[];
  roles?: RoleUserType[];
};

type UserFormProps = {
  defaultValues?: Partial<ExtendedUserFormValue>;
  userId?: string;
  isLoadingDetail?: boolean;
  isReadOnly?: boolean;
};

export default function UserFormEdit({ defaultValues, userId, ...props }: UserFormProps) {
  const router = useRouter();
  // const [showPassword, setShowPassword] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchHostValue, debounceHostValue, setSearchHostValue] = useDebouncedState('', 500);
  const [searchRoleValue, debounceRoleValue, setSearchRoleValue] = useDebouncedState('', 500);
  //need to set flag on the first mounted to true for triggering role fetched based on selected host id (get from api data)
  const [isHostSelected, setIsHostSelected] = useState(true);

  const { toast } = useToast();
  const form = useForm<ExtendedUserFormValue>({
    resolver: zodResolver(UserUpdateSchema),
    defaultValues: {
      username: '',
      // password: '',
      role: '',
      host: '',
      email: '',
    },
  });

  const { reset } = form;

  useEffect(() => {
    if (defaultValues) {
      reset({
        username: defaultValues.username ?? '',
        // password: defaultValues.password ?? '',
        role: String(defaultValues.roles?.[0].id ?? ''),
        host: String(defaultValues.roles?.[0].host_id) ?? '',
        email: defaultValues.email ?? '',
      });
    }
  }, [defaultValues, reset]);

  /**
   * Host behaviour function
   */
  // watch the host select
  const selectedHost = useWatch({
    control: form.control,
    name: 'host',
  });

  const handleHostSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setIsHostSelected(false);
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

  /**
   * Role behaviour function
   */
  const handleRoleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchRoleValue(value);
  };
  // this role will fetching after selected host
  const roleParams = useMemo(() => {
    return {
      host_id: selectedHost as string,
      search: debounceRoleValue,
      limit: 100,
    };
  }, [selectedHost, debounceRoleValue]);

  const {
    data: roleData,
    isLoading: isLoadingRole,
    fetchNextPage: fetchNextPageRole,
    hasNextPage: hasNextPageRole,
    isFetchingNextPage: isFetchingNextPageRole,
  } = useFetchRoleManagementInfinite<RoleManagementType>(
    roleParams,
    !!selectedHost && isHostSelected,
  ); //for triggering if host already selected and field

  const allRoles = roleData?.pages.flatMap((page) => page?.data) ?? [];

  const convertedRolesOption = allRoles?.map((role) => ({
    value: String(role.id),
    label: role.name,
  }));
  // end role behaviour function and hooks

  const mutationUpdate = useMutationUpdateUser();

  const onSubmit = async (data: UserFormValue) => {
    try {
      const payload = {
        username: data.username,
        role_id: [Number(data.role)],
        email: data.email,
      };
      if (userId) {
        await mutationUpdate.mutateAsync({ id: userId, params: payload });
      }
      handleBackNavigate();
      toast({
        variant: 'success',
        title: `${userId ? 'Updated' : 'Added'}  Successfully`,
        description: `The user has been ${userId ? 'updated' : 'added'} successfully.`,
      });
    } catch (error) {
      const message = extractErrorMessage(error);
      if (message.toLowerCase().includes('already exists')) {
        form.setError('username', {
          // type: 'onBlur',
          message: 'Username already exists',
        });
      }
      toast({
        variant: 'destructive',
        title: 'Updated Failed',
        description: `There was an error ${userId ? 'updating' : 'adding'} the user. Please try again.`,
      });
    } finally {
      handleCloseModal();
    }
  };

  const handleBackNavigate = () => {
    router.push('/dashboard/user-management');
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
        <UserSkeletonForm />
      ) : (
        <div>
          <Form {...form}>
            <form className="w-full space-y-5">
              <div className="space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="username"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Username</FormLabel>
                        <FormControl>
                          <Input
                            type="username"
                            placeholder="Enter your username..."
                            disabled={mutationUpdate.isPending || props.isReadOnly}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input
                            type="text"
                            placeholder="Enter your email..."
                            disabled
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="host"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Select Host Name</FormLabel>
                        <FormControl>
                          <InputSelect
                            {...field}
                            disabled={props.isReadOnly}
                            options={!isLoading ? convertedHostsOption : []}
                            value={field.value}
                            onValueChange={(v) => {
                              field.onChange(v);
                              setIsHostSelected(true);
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
                  <FormField
                    control={form.control}
                    name="role"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Select Role</FormLabel>
                        <FormControl>
                          <InputSelect
                            {...field}
                            options={!isLoadingRole ? convertedRolesOption : []}
                            value={field.value}
                            onValueChange={(v) => {
                              field.onChange(v);
                            }}
                            clearable
                            manualSearch={true}
                            onSearch={handleRoleSearchChange}
                            searchQuery={searchRoleValue}
                            isLoading={isLoadingRole}
                            fetchNextPage={fetchNextPageRole}
                            hasNextPage={hasNextPageRole}
                            isFetchingNextPage={isFetchingNextPageRole}
                            disabled={!selectedHost || props.isReadOnly}
                          >
                            {(provided) => (
                              <InputSelectTrigger
                                {...provided}
                                selectedValue={mutationUpdate.isSuccess ? '' : field.value}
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
                  disabled={mutationUpdate.isPending}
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
        title={USER_EDIT_PAGE.MODAL.CONFIRM.title}
        description={USER_EDIT_PAGE.MODAL.CONFIRM.desc}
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
            disabled={mutationUpdate.isPending}
            onClick={form.handleSubmit(onSubmit)}
          >
            Save
          </Button>
        </div>
      </Modal>
    </>
  );
}
