import { useForm } from 'react-hook-form';
import { useEffect } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useParams } from 'next/navigation';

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
import { HostEndpointType } from '@/types/type';
import { HostEndpointSchema } from '@/schemas/host/host-endpoint-schema';

import {
  useMutationAddHostEndpoint,
  useMutationUpdateHostEndpoint,
} from '@/services/host-endpoint-management/action';

import { HOST_ENDPOINT_ADD, HOST_ENDPOINT_EDIT } from '../../_constant';
import { useServerFormError } from '@/hooks/use-server-from-error';

interface IModalHostEndpointFormEdit {
  isModalOpen: boolean;
  handleCloseModal: () => void;
  rowSelected?: Partial<HostEndpointType>;
  isDetailMode?: boolean;
}

type HostFormValue = z.infer<typeof HostEndpointSchema>;

/**
 * ModalHostFormEdnpointEdit component handles the modal form for host menu management.
 * This component supports three actions:
 * - Add: Allows users to add a new data.
 * - Edit: Allows users to edit an existing data.
 */
export default function ModalHostEndpointFormEdit({
  isModalOpen,
  handleCloseModal,
  rowSelected,
}: IModalHostEndpointFormEdit) {
  const { toast } = useToast();
  const { host_menu_id } = useParams();

  // determine variable the mode based on the presence of rowSelected and isDetailMode or isEditMode
  const isEditMode = Boolean(rowSelected?.id);
  const MODAL_TITLE = isEditMode ? HOST_ENDPOINT_EDIT.MODAL.title : HOST_ENDPOINT_ADD.MODAL.title;
  const MODAL_DESC = isEditMode ? HOST_ENDPOINT_EDIT.MODAL.desc : HOST_ENDPOINT_ADD.MODAL.desc;
  const MODAL_BUTTON = isEditMode
    ? HOST_ENDPOINT_EDIT.MODAL.button
    : HOST_ENDPOINT_ADD.MODAL.button;

  const TOAST_ERROR_TITLE = isEditMode
    ? HOST_ENDPOINT_EDIT.MODAL.error.title
    : HOST_ENDPOINT_ADD.MODAL.error.title;
  const TOAST_ERROR_DESC = isEditMode
    ? HOST_ENDPOINT_EDIT.MODAL.error.description
    : HOST_ENDPOINT_ADD.MODAL.error.description;

  const defaultValues = {
    host_endpoint_name: '',
  };
  const form = useForm<HostFormValue>({
    resolver: zodResolver(HostEndpointSchema),
    defaultValues,
  });

  const mutationAdd = useMutationAddHostEndpoint();
  const mutationUpdate = useMutationUpdateHostEndpoint();

  const { handleServerFormError } = useServerFormError();

  useEffect(() => {
    if (isEditMode && rowSelected) {
      form.reset({
        host_endpoint_name: rowSelected.value || '',
      });
    } else {
      form.reset(defaultValues);
    }
  }, [isEditMode, rowSelected]);

  const isMutationPending = mutationAdd.isPending || mutationUpdate.isPending;

  const onSubmit = async (data: HostFormValue) => {
    try {
      const payload = {
        value: data.host_endpoint_name,
        module_id: Number(host_menu_id),
      };
      // if editing, we need to include the id
      if (isEditMode && rowSelected?.id) {
        await mutationUpdate.mutateAsync({ id: rowSelected.id as string, params: payload });
        toast({
          variant: 'success',
          title: HOST_ENDPOINT_EDIT.MODAL.success.title,
          description: HOST_ENDPOINT_EDIT.MODAL.success.description,
        });
        form.reset();
        handleCloseModal();
        return;
      }
      await mutationAdd.mutateAsync(payload);
      toast({
        variant: 'success',
        title: HOST_ENDPOINT_ADD.MODAL.success.title,
        description: HOST_ENDPOINT_ADD.MODAL.success.description,
      });
      form.reset();
      handleCloseModal();
    } catch (error) {
      const handledError = handleServerFormError(error, form.setError, [
        {
          matchText: 'data exists',
          field: 'host_endpoint_name',
          toastMessage: 'This Host Endpoint Name is already taken, please choose another.',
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
                    name="host_endpoint_name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Host Endpoint Name</FormLabel>
                        <FormControl>
                          <Input
                            type="text"
                            placeholder="Enter Host Endpoint Name"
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
