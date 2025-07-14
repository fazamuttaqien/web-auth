import { Button } from '@/components/atoms/button';
import { Modal } from '@/components/molecules/modal/modal';
import { HOST_ACTION_DELETE } from '../../_constant';

interface ModalHostActionDeleteProps {
  isModalOpen: boolean;
  handleCloseModal: () => void;
  rowSelected: Record<string, unknown>;
  isLoading?: boolean;
  handleDelete: () => void;
}

export default function ModalHostActionDelete({
  isModalOpen,
  handleCloseModal,
  isLoading,
  handleDelete,
}: ModalHostActionDeleteProps) {
  return (
    <Modal
      title={HOST_ACTION_DELETE.MODAL.title}
      description={HOST_ACTION_DELETE.MODAL.desc}
      isOpen={isModalOpen}
      onClose={handleCloseModal}
    >
      <div className="flex w-full justify-end space-x-2 pt-6">
        <Button size="sm" variant="secondary" onClick={handleCloseModal}>
          Cancel
        </Button>
        <Button size="sm" variant="destructive" disabled={isLoading} onClick={handleDelete}>
          {HOST_ACTION_DELETE.MODAL.button}
        </Button>
      </div>
    </Modal>
  );
}
