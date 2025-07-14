import { Button } from '@/components/atoms/button';
import { Input } from '@/components/atoms/input';
import { Skeleton } from '@/components/atoms/skeleton';
import PageHeader from '@/components/molecules/header/page-header';
import useDebouncedState from '@/hooks/use-debouce';
import { useFetchHostManagementInfinite } from '@/services/host-management/action';
import { HostManagementType } from '@/types/type';
import { useState } from 'react';

interface ICardHost {
  title: string;
  total?: string | number;
  isActive: boolean;
  host: HostManagementType;
  handleSelectHost: (host: HostManagementType) => void;
}
interface IHostNameWidget {
  handleSelectHost: (host: HostManagementType) => void;
}

const CardHost = ({ title, host, handleSelectHost, isActive }: ICardHost) => (
  <div
    onClick={() => handleSelectHost(host)}
    className={`flex items-center select-none cursor-pointer justify-between px-2 py-2 rounded-md transition-colors duration-200 
      ${isActive ? 'bg-blue-100' : 'hover:bg-neutral-50'}`}
  >
    <h6 className="min-w-0 truncate overflow-hidden whitespace-nowrap text-sm text-neutral-700 font-medium mr-5">
      {title}
    </h6>
  </div>
);

export default function HostNameWidget({ handleSelectHost }: IHostNameWidget) {
  const [inputValue, debouncedValue, setInputValue] = useDebouncedState('', 500);
  const [selectedHost, setSelectedHost] = useState('');
  const params = {
    search: debouncedValue,
  };
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleSelectHostChange = (host: HostManagementType) => {
    setSelectedHost(host.name);
    handleSelectHost(host);
  };

  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useFetchHostManagementInfinite<HostManagementType>(params);

  const allHosts = data?.pages.flatMap((page) => page.data) ?? [];

  return (
    <div className="p-3">
      <PageHeader className="mb-3" title="Host Name" />
      <Input placeholder="Search name..." value={inputValue} onChange={handleInputChange} />
      <div className="mt-3 space-y-2">
        {isLoading ? (
          Array.from({ length: 5 }).map((_, i) => (
            <Skeleton className="w-full h-9 bg-slate-100" key={i} />
          ))
        ) : allHosts.length === 0 ? (
          <p className="text-center text-sm text-slate-600">No hosts found.</p>
        ) : (
          <div className="overflow-y-scroll max-h-[400px] thin-scrollbar">
            {allHosts.map((host) => (
              <CardHost
                key={host.id}
                host={host}
                title={host.name}
                isActive={selectedHost === host.name}
                handleSelectHost={() => handleSelectHostChange(host)}
              />
            ))}
          </div>
        )}

        {!isLoading && hasNextPage && (
          <Button
            variant="outline-default"
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="w-full"
          >
            {isFetchingNextPage ? 'Loading...' : 'Load More'}
          </Button>
        )}
      </div>
    </div>
  );
}
