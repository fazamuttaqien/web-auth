// utils/handle-form-error.ts
import { AxiosError } from 'axios';
import { FieldValues, Path, UseFormSetError } from 'react-hook-form';

type ServerErrorRule<T extends FieldValues> = {
  matchText: string;
  field: keyof T;
  message: string;
};

export function handleServerFormError<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
  rules: ServerErrorRule<T>[],
): boolean {
  if (error instanceof AxiosError) {
    const errorMessage = error.response?.data?.message || error.message;

    for (const rule of rules) {
      if (errorMessage.includes(rule.matchText)) {
        setError(rule.field as `root.${string}` | 'root' | Path<T>, {
          type: 'server',
          message: rule.message,
        });
        return true;
      }
    }
  }

  return false;
}
