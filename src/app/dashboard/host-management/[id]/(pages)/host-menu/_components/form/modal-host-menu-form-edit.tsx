import { useForm } from 'react-hook-form';
import { useEffect } from 'react';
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
import { HostMenuType } from '@/types/type';
import { HostMenuSchema } from '@/schemas/host/host-menu-schema';
import {
  useMutationAddHostMenu,
  useMutationUpdateHostMenu,
} from '@/services/host-menu-management/action';
import { HOST_MENU_ADD, HOST_MENU_EDIT } from '../../_constant';
import { useParams } from 'next/navigation';
import { useServerFormError } from '@/hooks/use-server-from-error';

interface IModalHostMenuFormEdit {
  isModalOpen: boolean;
  handleCloseModal: () => void;
  rowSelected?: Partial<HostMenuType>;
  isDetailMode?: boolean;
}

type HostFormValue = z.infer<typeof HostMenuSchema>;

/**
 * ModalHostFormMenuEdit component handles the modal form for host menu management.
 * This component supports three actions:
 * - Add: Allows users to add a new host menu.
 * - Edit: Allows users to edit an existing host menu.
 */
export default function ModalHostMenuFormEdit({
  isModalOpen,
  handleCloseModal,
  rowSelected,
}: IModalHostMenuFormEdit) {
  const { toast } = useToast();
  const { id } = useParams();

  // determine variable the mode based on the presence of rowSelected and isDetailMode or isEditMode
  const isEditMode = Boolean(rowSelected?.id);
  const MODAL_TITLE = isEditMode ? HOST_MENU_EDIT.MODAL.title : HOST_MENU_ADD.MODAL.title;
  const MODAL_DESC = isEditMode ? HOST_MENU_EDIT.MODAL.desc : HOST_MENU_ADD.MODAL.desc;
  const MODAL_BUTTON = isEditMode ? HOST_MENU_EDIT.MODAL.button : HOST_MENU_ADD.MODAL.button;

  const TOAST_ERROR_TITLE = isEditMode
    ? HOST_MENU_EDIT.MODAL.error.title
    : HOST_MENU_ADD.MODAL.error.title;
  const TOAST_ERROR_DESC = isEditMode
    ? HOST_MENU_EDIT.MODAL.error.description
    : HOST_MENU_ADD.MODAL.error.description;

  const defaultValues = {
    host_menu_name: '',
  };
  const form = useForm<HostFormValue>({
    resolver: zodResolver(HostMenuSchema),
    defaultValues,
  });

  const mutationAdd = useMutationAddHostMenu();
  const mutationUpdate = useMutationUpdateHostMenu();

  const { handleServerFormError } = useServerFormError();
  useEffect(() => {
    if (isEditMode && rowSelected) {
      form.reset({
        host_menu_name: rowSelected.name || '',
      });
    } else {
      form.reset(defaultValues);
    }
  }, [isEditMode, rowSelected]);

  const isMutationPending = mutationAdd.isPending || mutationUpdate.isPending;

  const onSubmit = async (data: HostFormValue) => {
    try {
      const payload = {
        name: data.host_menu_name,
        host_id: Number(id),
      };
      // if editing, we need to include the id
      if (isEditMode && rowSelected?.id) {
        await mutationUpdate.mutateAsync({ id: rowSelected.id as string, params: payload });
        toast({
          variant: 'success',
          title: HOST_MENU_EDIT.MODAL.success.title,
          description: HOST_MENU_EDIT.MODAL.success.description,
        });
        form.reset();
        handleCloseModal();
        return;
      }
      await mutationAdd.mutateAsync(payload);
      toast({
        variant: 'success',
        title: HOST_MENU_ADD.MODAL.success.title,
        description: HOST_MENU_ADD.MODAL.success.description,
      });
      form.reset();
      handleCloseModal();
    } catch (error: unknown) {
      const handledError = handleServerFormError(error, form.setError, [
        {
          matchText: 'data exists',
          field: 'host_menu_name',
          toastMessage: 'This Host menu name is already taken, please choose another.',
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
            <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-5">
              <div className="space-y-3">
                <div className="grid grid-cols-1 gap-4">
                  <FormField
                    control={form.control}
                    name="host_menu_name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Host Menu Name</FormLabel>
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
              <div className="flex w-full justify-end space-x-2">
                <Button size="sm" variant="secondary" type="button" onClick={handleCloseModal}>
                  Cancel
                </Button>
                <Button size="sm" variant="primary" disabled={isMutationPending} type="submit">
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
