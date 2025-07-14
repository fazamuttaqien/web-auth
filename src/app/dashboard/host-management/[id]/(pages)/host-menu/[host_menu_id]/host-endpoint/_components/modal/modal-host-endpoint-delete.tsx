import { Button } from '@/components/atoms/button';
import { Modal } from '@/components/molecules/modal/modal';
import { HOST_ENDPOINT_DELETE } from '../../_constant';

interface ModalHostEndpointDeleteProps {
  isModalOpen: boolean;
  handleCloseModal: () => void;
  rowSelected: Record<string, unknown>;
  isLoading?: boolean;
  handleDelete: () => void;
}

export default function ModalHostEndpointDelete({
  isModalOpen,
  handleCloseModal,
  isLoading,
  handleDelete,
}: ModalHostEndpointDeleteProps) {
  return (
    <Modal
      title={HOST_ENDPOINT_DELETE.MODAL.title}
      description={HOST_ENDPOINT_DELETE.MODAL.desc}
      isOpen={isModalOpen}
      onClose={handleCloseModal}
    >
      <div className="flex w-full justify-end space-x-2 pt-6">
        <Button size="sm" variant="secondary" onClick={handleCloseModal}>
          Cancel
        </Button>
        <Button size="sm" variant="destructive" disabled={isLoading} onClick={handleDelete}>
          {HOST_ENDPOINT_DELETE.MODAL.button}
        </Button>
      </div>
    </Modal>
  );
}
