'use client';

import { Skeleton } from '@/components/ui/skeleton';

export default function UserSkeletonForm() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {Array.from({ length: 5 }).map((_, idx) => (
        <div key={idx}>
          <Skeleton className="h-5 w-1/2 rounded-md bg-slate-50 mb-3" />
          <Skeleton className="h-10 w-full rounded-md bg-slate-100" />
        </div>
      ))}
    </div>
  );
}
