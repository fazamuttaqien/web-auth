import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Modal } from '@/components/molecules/modal/modal';
import { HOST_ADD, HOST_EDIT, HOST_VIEW } from '../../_constant';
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
import { HostSchema } from '@/schemas/host/host-schema';
import { useMutationAddHost, useMutationUpdateHost } from '@/services/host-management/action';
import { Input } from '@/components/atoms/input';
import { HostManagementType } from '@/types/type';
import { useServerFormError } from '@/hooks/use-server-from-error';

interface IModalHostFormEdit {
  isOpenModal: boolean;
  handleCloseModal: () => void;
  rowSelected?: Partial<HostManagementType>;
  isDetailMode?: boolean;
}

type HostFormValue = z.infer<typeof HostSchema>;

/**
 * ModalHostFormEdit component handles the modal form for host management.
 * This component supports three actions:
 * - Add: Allows users to add a new host.
 * - Edit: Allows users to edit an existing host.
 * - Read: Allows users to view host details in a read-only mode (future extension, not currently implemented).
 */
export default function ModalHostFormEdit({
  isOpenModal,
  handleCloseModal,
  rowSelected,
  isDetailMode = false,
}: IModalHostFormEdit) {
  const { toast } = useToast();

  // determine variable the mode based on the presence of rowSelected and isDetailMode or isEditMode
  const isEditMode = Boolean(rowSelected?.id);
  const MODAL_TITLE = isDetailMode
    ? HOST_VIEW.MODAL.title
    : isEditMode
      ? HOST_EDIT.MODAL.title
      : HOST_ADD.MODAL.title;
  const MODAL_DESC = isDetailMode
    ? HOST_VIEW.MODAL.desc
    : isEditMode
      ? HOST_EDIT.MODAL.desc
      : HOST_ADD.MODAL.desc;
  const MODAL_BUTTON = isDetailMode
    ? HOST_VIEW.MODAL.button
    : isEditMode
      ? HOST_EDIT.MODAL.button
      : HOST_ADD.MODAL.button;

  const TOAST_ERROR_TITLE = isEditMode ? HOST_EDIT.MODAL.error.title : HOST_ADD.MODAL.error.title;
  const TOAST_ERROR_DESC = isEditMode
    ? HOST_EDIT.MODAL.error.description
    : HOST_ADD.MODAL.error.description;

  const defaultValues = {
    host_name: '',
    host_url: '',
  };
  const form = useForm<HostFormValue>({
    resolver: zodResolver(HostSchema),
    defaultValues,
  });

  const mutationAdd = useMutationAddHost();
  const mutationUpdate = useMutationUpdateHost();

  const { handleServerFormError } = useServerFormError();

  useEffect(() => {
    if (isEditMode && rowSelected) {
      form.reset({
        host_name: rowSelected.name || '',
        host_url: rowSelected.value || '',
      });
    } else {
      form.reset(defaultValues);
    }
  }, [isEditMode, rowSelected]);

  const isMutationPending = mutationAdd.isPending || mutationUpdate.isPending;

  const onSubmit = async (data: HostFormValue) => {
    // terminate early if the form is in detail mode
    if (isDetailMode) return;

    try {
      const payload = {
        name: data.host_name,
        value: data.host_url,
      };
      // if editing, we need to include the id
      if (isEditMode && rowSelected?.id) {
        await mutationUpdate.mutateAsync({ id: rowSelected.id as string, params: payload });
        toast({
          variant: 'success',
          title: HOST_EDIT.MODAL.success.title,
          description: HOST_EDIT.MODAL.success.description,
        });
        form.reset();
        handleCloseModal();
        return;
      }
      await mutationAdd.mutateAsync(payload);
      toast({
        variant: 'success',
        title: HOST_ADD.MODAL.success.title,
        description: HOST_ADD.MODAL.success.description,
      });
      form.reset();
      handleCloseModal();
    } catch (error: unknown) {
      const handled = handleServerFormError(error, form.setError, [
        {
          matchText: 'data exists',
          field: 'host_name',
          toastMessage: 'This Host name or URL is already taken, please choose another.',
          showToast: true,
        },
      ]);

      if (!handled) {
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
        isOpen={isOpenModal}
        onClose={handleCloseModal}
      >
        <div className="modal-form">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-5">
              <div className="space-y-3">
                <div className="grid grid-cols-1 gap-4">
                  <FormField
                    control={form.control}
                    name="host_name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Host Name</FormLabel>
                        <FormControl>
                          <Input
                            type="text"
                            placeholder="Enter Host Name"
                            disabled={isMutationPending || isDetailMode}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="host_url"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Host Url</FormLabel>
                        <FormControl>
                          <Input
                            type="text"
                            placeholder="Enter Host Url"
                            disabled={isMutationPending || isDetailMode}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
              <div className="flex w-full justify-end space-x-2">
                <Button size="sm" variant="secondary" type="button" onClick={handleCloseModal}>
                  Cancel
                </Button>
                <Button
                  size="sm"
                  variant="primary"
                  disabled={isMutationPending || isDetailMode}
                  type="submit"
                >
                  {MODAL_BUTTON}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </Modal>
    </>
  );
}
