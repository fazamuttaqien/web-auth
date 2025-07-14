import { useToast } from '@/hooks/use-toast';
import { UseFormSetError } from 'react-hook-form';
import { AxiosError } from 'axios';

interface ServerFormErrorMatch {
  matchText: string;
  field?: string;
  message?: string;
  toastMessage?: string;
  showFormError?: boolean;
  showToast?: boolean;
}

export function useServerFormError() {
  const { toast } = useToast();

  function handleServerFormError(
    error: unknown,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setError: UseFormSetError<any>,
    matchers: ServerFormErrorMatch[],
  ): boolean {
    let errorMessage;
    if (error instanceof AxiosError) {
      errorMessage = error?.response?.data?.message || (error as Error)?.message || '';
    }
    for (const matcher of matchers) {
      if (errorMessage.includes(matcher.matchText)) {
        if (matcher.showFormError ?? (matcher.field != null && matcher.message != null)) {
          if (matcher.field && matcher.message) {
            setError(matcher.field, {
              type: 'server',
              message: matcher.message,
            });
          }
        }

        if (matcher.showToast && matcher.toastMessage) {
          toast({
            variant: 'destructive',
            title: 'Error',
            description: matcher.toastMessage,
          });
        }
        return true; // error handled by this hooks
      }
    }
    return false;
  }

  return { handleServerFormError };
}
