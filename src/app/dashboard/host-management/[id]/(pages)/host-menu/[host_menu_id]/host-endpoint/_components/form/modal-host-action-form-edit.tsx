import { useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

import { Modal } from '@/components/molecules/modal/modal';
import { Button } from '@/components/atoms/button';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/organisms/form';
import { useToast } from '@/hooks/use-toast';

import { Input } from '@/components/atoms/input';

import { HostActionSchema } from '@/schemas/host/host-action-schema';
import { HostActionType, HostEndpointType } from '@/types/type';
import {
  useFetchActionMethods,
  useMutationAddHostAction,
  useMutationUpdateHostAction,
} from '@/services/host-action-management/action';

import { HOST_ACTION_ADD, HOST_ACTION_EDIT } from '../../_constant';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import useDebouncedState from '@/hooks/use-debouce';
import { useParams } from 'next/navigation';
import { useFetchHostEndpointManagementInfinite } from '@/services/host-endpoint-management/action';
import { InputSelect, InputSelectTrigger } from '@/components/molecules/select-search';
import { useServerFormError } from '@/hooks/use-server-from-error';

interface IModalHostEndpointFormEdit {
  isModalOpen: boolean;
  handleCloseModal: () => void;
  rowSelected?: Partial<HostActionType>;
  isDetailMode?: boolean;
}

type HostFormValue = z.infer<typeof HostActionSchema>;

/**
 * ModalHostFormMenuEdit component handles the modal form for host menu management.
 * This component supports three actions:
 * - Add: Allows users to add a new host menu.
 * - Edit: Allows users to edit an existing host menu.
 */
export default function ModalHostActionFormEdit({
  isModalOpen,
  handleCloseModal,
  rowSelected,
}: IModalHostEndpointFormEdit) {
  const { toast } = useToast();
  const { host_menu_id } = useParams();
  const [searchEndpointValue, debounceHostEndpointValue, setSearchEndpointValue] =
    useDebouncedState('', 500);
  const [openSelect, setOpenSelect] = useState<null | 'endpoint' | 'method'>(null);

  const paramsEndpoint = {
    search: debounceHostEndpointValue,
    limit: 100,
    module_id: Number(host_menu_id),
  };

  const {
    data: endpointData,
    isLoading: isLoadingEndpoint,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useFetchHostEndpointManagementInfinite<HostEndpointType>(paramsEndpoint);

  const allEndpoints = endpointData?.pages.flatMap((page) => page?.data) ?? [];

  const convertedEndpointsOption = allEndpoints?.map((endpoint) => ({
    value: String(endpoint.id),
    label: endpoint.value,
  }));

  // determine variable the mode based on the presence of rowSelected and isDetailMode or isEditMode
  const isEditMode = Boolean(rowSelected?.id);
  const MODAL_TITLE = isEditMode ? HOST_ACTION_EDIT.MODAL.title : HOST_ACTION_ADD.MODAL.title;
  const MODAL_DESC = isEditMode ? HOST_ACTION_EDIT.MODAL.desc : HOST_ACTION_ADD.MODAL.desc;
  const MODAL_BUTTON = isEditMode ? HOST_ACTION_EDIT.MODAL.button : HOST_ACTION_ADD.MODAL.button;

  const TOAST_ERROR_TITLE = isEditMode
    ? HOST_ACTION_EDIT.MODAL.error.title
    : HOST_ACTION_ADD.MODAL.error.title;
  const TOAST_ERROR_DESC = isEditMode
    ? HOST_ACTION_EDIT.MODAL.error.description
    : HOST_ACTION_ADD.MODAL.error.description;

  const defaultValues = {
    method: '',
    action_name: '',
    endpoint_id: '',
  };
  const form = useForm<HostFormValue>({
    resolver: zodResolver(HostActionSchema),
    defaultValues,
  });

  const mutationAdd = useMutationAddHostAction();
  const mutationUpdate = useMutationUpdateHostAction();
  const { handleServerFormError } = useServerFormError();

  const { data: methodData } = useFetchActionMethods();

  const optionMethods = methodData?.data ?? [];

  useEffect(() => {
    if (isEditMode && rowSelected) {
      form.reset({
        action_name: rowSelected.name || '',
        method: rowSelected.method || '',
        endpoint_id: rowSelected.endpoint_id || '',
      });
    } else {
      form.reset(defaultValues);
    }
  }, [isEditMode, rowSelected]);

  const isMutationPending = mutationAdd.isPending || mutationUpdate.isPending;

  const onSubmit = async (data: HostFormValue) => {
    try {
      const payload = {
        name: data.action_name,
        endpoint_id: Number(data.endpoint_id),
        method: data.method,
      };
      // if editing, we need to include the id
      if (isEditMode && rowSelected?.id) {
        await mutationUpdate.mutateAsync({ id: rowSelected.id as string, params: payload });
        toast({
          variant: 'success',
          title: HOST_ACTION_EDIT.MODAL.success.title,
          description: HOST_ACTION_EDIT.MODAL.success.description,
        });
        form.reset();
        handleCloseModal();
        return;
      }
      await mutationAdd.mutateAsync(payload);
      toast({
        variant: 'success',
        title: HOST_ACTION_ADD.MODAL.success.title,
        description: HOST_ACTION_ADD.MODAL.success.description,
      });
      form.reset();
      handleCloseModal();
    } catch (error) {
      const handledError = handleServerFormError(error, form.setError, [
        {
          matchText: 'data exists',
          field: 'host_action_name',
          toastMessage: 'This Host Action Name is already taken, please choose another.',
          showToast: true,
        },
      ]);
      if (!handledError) {
        toast({
          variant: 'destructive',
          title: TOAST_ERROR_TITLE,
          description: TOAST_ERROR_DESC,
        });
      }
    }
  };

  const handleEndpointSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchEndpointValue(value);
  };

  return (
    <>
      <Modal
        title={MODAL_TITLE}
        description={MODAL_DESC}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      >
        <div className="modal-form">
          <Form {...form}>
            <form className="w-full space-y-5">
              <div className="space-y-3">
                <div className="grid grid-cols-1 gap-4">
                  <FormField
                    control={form.control}
                    name="endpoint_id"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Select Endpoint</FormLabel>
                        <FormControl>
                          <InputSelect
                            {...field}
                            options={!isLoadingEndpoint ? convertedEndpointsOption : []}
                            value={field.value as string}
                            onValueChange={(v) => {
                              field.onChange(v);
                              // setIsHostSelected(true);
                            }}
                            clearable
                            manualSearch={true}
                            onSearch={handleEndpointSearchChange}
                            searchQuery={searchEndpointValue}
                            isLoading={isLoadingEndpoint}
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
                <div className="grid grid-cols-1 gap-4">
                  <FormField
                    control={form.control}
                    name="method"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Select Method</FormLabel>
                        <FormControl>
                          <Select
                            open={openSelect === 'method'}
                            onOpenChange={(isOpen) => {
                              setOpenSelect(isOpen ? 'method' : null);
                            }}
                            disabled={isMutationPending}
                            {...field}
                            value={field.value}
                            onValueChange={field.onChange}
                          >
                            <SelectTrigger className="peer h-10 w-full">
                              <SelectValue placeholder="Select Method" />
                            </SelectTrigger>
                            <SelectContent className="w-full z-[99999]">
                              <SelectGroup>
                                {optionMethods.map((method) => (
                                  <SelectItem key={method} value={method}>
                                    {method}
                                  </SelectItem>
                                ))}
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid grid-cols-1 gap-4">
                  <FormField
                    control={form.control}
                    name="action_name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Action Name</FormLabel>
                        <FormControl>
                          <Input
                            type="text"
                            placeholder="Enter Host Menu Name"
                            disabled={isMutationPending}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            </form>
          </Form>
        </div>
        <div className="flex w-full justify-end space-x-2 pt-6">
          <Button size="sm" variant="secondary" onClick={handleCloseModal}>
            Cancel
          </Button>
          <Button
            size="sm"
            variant="primary"
            disabled={isMutationPending}
            onClick={form.handleSubmit(onSubmit)}
          >
            {MODAL_BUTTON}
          </Button>
        </div>
      </Modal>
    </>
  );
}
