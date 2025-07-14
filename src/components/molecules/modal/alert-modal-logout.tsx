'use client';
import { useEffect, useState } from 'react';
import { UserCircle } from 'lucide-react';
import { Button } from '@/components/atoms/button';
import { Modal } from './modal';

interface AlertModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  loading: boolean;
  label?: string;
}

export const AlertModalLogout: React.FC<AlertModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  loading,
}) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <Modal title={``} description={``} isOpen={isOpen} onClose={onClose}>
      <div className="success-checkin flex flex-col justify-center items-center text-center gap-5">
        <UserCircle width={100} height={100} color="gray" />
        <div className="success-text flex flex-col gap-5">
          <h4 className="text-xl font-medium">Yakin akan keluar?</h4>
          <p className="text-gray-default text-sm">Anda akan keluar dari dashboard.</p>
        </div>
      </div>
      <div className="flex w-full items-center justify-center space-x-2 pt-6">
        <Button className="px-10" disabled={loading} variant="outline" onClick={onConfirm}>
          Ya
        </Button>
        <Button className="px-10" disabled={loading} onClick={onClose}>
          Tidak
        </Button>
      </div>
    </Modal>
  );
};
