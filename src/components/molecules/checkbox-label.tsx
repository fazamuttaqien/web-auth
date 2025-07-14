'use client';

import { Checkbox } from '@/components/atoms/checkbox';
import { cn } from '@/lib/utils';
import { CheckboxProps } from '@radix-ui/react-checkbox';
interface CheckboxLabelProps extends CheckboxProps {
  label: string;
  valueLabel: string;
}
export function CheckboxLabel({ label, valueLabel, ...props }: CheckboxLabelProps) {
  return (
    <div className="flex items-center space-x-2">
      <Checkbox {...props} id={valueLabel} />
      <label
        htmlFor={valueLabel}
        className={cn(
          'text-sm font-medium select-none leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
          props.className,
        )}
      >
        {label}
      </label>
    </div>
  );
}
