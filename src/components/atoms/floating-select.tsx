'use client';

import * as React from 'react';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

interface FloatingLabelSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { label: string; value: string }[];
  placeholder?: string;
  className?: string;
}

export function FloatingSelect({
  label,
  value,
  onChange,
  options,
  placeholder = ' ',
  className,
}: FloatingLabelSelectProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const isFloating = isOpen || value;

  return (
    <div className={cn('relative max-w-xs md:min-w-48 w-full', className)}>
      <label
        className={cn(
          'absolute text-nowrap bg-white overflow-x-hidden px-1 text-sm text-muted-foreground transition-all pointer-events-none',
          isFloating ? '-top-2 left-2 text-xs' : 'left-2 top-2.5',
        )}
      >
        {label}
      </label>
      <Select onValueChange={onChange} onOpenChange={setIsOpen} value={value}>
        <SelectTrigger className="peer h-10 w-full">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent className="w-full">
          <SelectGroup>
            {options.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
