'use client';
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
import { zodResolver } from '@hookform/resolvers/zod';
import { useMemo, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import * as z from 'zod';

import { Eye, EyeOff } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { UserSchema } from '@/schemas/user/user-schema';
import { InputSelect, InputSelectTrigger } from '@/components/molecules/select-search';
import { useFetchHostManagementInfinite } from '@/services/host-management/action';
import { HostManagementType, RoleManagementType } from '@/types/type';
import { useFetchRoleManagementInfinite } from '@/services/role-management/action';
import { useMutationAddUser } from '@/services/user-management/action';
import useDebouncedState from '@/hooks/use-debouce';
import { useRouter } from 'next/navigation';
import { extractErrorMessage } from '@/lib/utils';

type UserFormValue = z.infer<typeof UserSchema>;

export default function UserForm() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [searchHostValue, debounceHostValue, setSearchHostValue] = useDebouncedState('', 500);
  const [searchRoleValue, debounceRoleValue, setSearchRoleValue] = useDebouncedState('', 500);
  const [isHostSelected, setIsHostSelected] = useState(false);
  const defaultValues = {
    username: '',
    password: '',
    role: '',
    host: '',
    email: '',
  };
  const { toast } = useToast();
  const form = useForm<UserFormValue>({
    resolver: zodResolver(UserSchema),
    defaultValues,
  });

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
  // end host behaviour logic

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
      host_id: selectedHost,
      search: debounceRoleValue,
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
    isHostSelected, //for triggering select role if selected host
  );

  const allRoles = roleData?.pages.flatMap((page) => page?.data) ?? [];

  const convertedRolesOption = allRoles?.map((role) => ({
    value: String(role.id),
    label: role.name,
  }));

  const mutationAdd = useMutationAddUser();

  const onSubmit = async (data: UserFormValue) => {
    try {
      const payload = {
        username: data.username,
        password: data.password,
        role_id: [Number(data.role)],
        email: data.email,
      };
      await mutationAdd.mutateAsync(payload);
      toast({
        variant: 'success',
        title: 'Added Successfully',
        description: 'The user has been added successfully.',
      });
      form.reset();
      router.push(`/dashboard/user-management`);
    } catch (error) {
      console.error('Error during add user:', error);
      const message = extractErrorMessage(error);
      if (message.toLowerCase().includes('username')) {
        form.setError('username', { message });
      }

      if (message.toLowerCase().includes('email')) {
        form.setError('email', { message });
      }

      toast({
        variant: 'destructive',
        title: 'Added Failed',
        description: 'There was an error adding the user. Please try again.',
      });
    }
  };

  return (
    <>
      <Form {...form}>
        <form className="w-full space-y-5">
          <div className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                        disabled={mutationAdd.isPending}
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
                        type="username"
                        placeholder="Enter your email..."
                        disabled={mutationAdd.isPending}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter your password..."
                          disabled={mutationAdd.isPending}
                          {...field}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                          onClick={() => setShowPassword(!showPassword)}
                          tabIndex={-1}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                          ) : (
                            <Eye className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                          )}
                          <span className="sr-only">
                            {showPassword ? 'Hide password' : 'Show password'}
                          </span>
                        </Button>
                      </div>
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
                            selectedValue={mutationAdd.isSuccess ? '' : provided.selectedValue}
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
                        disabled={!selectedHost}
                      >
                        {(provided) => (
                          <InputSelectTrigger
                            {...provided}
                            selectedValue={mutationAdd.isSuccess ? '' : provided.selectedValue}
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
      <div className="flex justify-end my-5">
        <Button
          variant="primary"
          disabled={mutationAdd.isPending}
          className="ml-auto font-semibold px-7"
          type="button"
          onClick={form.handleSubmit(onSubmit)}
        >
          Save
        </Button>
      </div>
    </>
  );
}
