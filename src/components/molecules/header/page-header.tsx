'use client';

import { cn } from '@/lib/utils';

interface PageHeaderProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
  required?: boolean;
}

export default function PageHeader({
  title,
  description,
  children,
  className,
  required,
}: PageHeaderProps) {
  return (
    <header className={cn('header-page flex justify-between items-center', className)}>
      <div className="flex flex-col">
        <h4 className="text-lg font-semibold flex items-center">
          {title}
          {required && <span className="text-red-500 ml-1">*</span>}
        </h4>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      {children}
    </header>
  );
}
