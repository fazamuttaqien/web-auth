import { useCallback } from 'react';
import { toast } from './use-toast';

export const useClipboardCopy = () => {
  const copyToClipboard = useCallback((value: string, messageLabel: string) => {
    navigator.clipboard
      .writeText(value)
      .then(() => {
        toast({
          variant: 'success',
          title: 'Copied',
          description: `${messageLabel} copied to clipboard!`,
        });
      })
      .catch(() => {
        toast({
          variant: 'destructive',
          title: 'Copy Failed',
          description: `Failed to copy ${messageLabel}. Please try again.`,
        });
      });
  }, []);

  return { copyToClipboard };
};
