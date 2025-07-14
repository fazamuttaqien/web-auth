import { Input } from '@/components/atoms/input';
import { Table } from '@tanstack/react-table';
import { useEffect } from 'react';
import useDebouncedState from '@/hooks/use-debouce';
import { useHostActionManagementStore } from '@/store/host/use-host-action-management-store';
// import { InputSelect, InputSelectTrigger } from '@/components/molecules/select-search';
// import { useFetchHostEndpointManagementInfinite } from '@/services/host-endpoint-management/action';
// import { HostEndpointType } from '@/types/type';
// import { useParams } from 'next/navigation';
interface FilterProps<TData> {
  table: Table<TData>;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const HostActionManagementFilter = <TData, _>({ table }: FilterProps<TData>) => {
  const { setFilter } = useHostActionManagementStore();
  // const { id: host_id } = useParams();
  // const [filterRow, setFilterRow] = useState(filter.size);
  const [inputValue, debouncedValue, setInputValue] = useDebouncedState('', 300);
  // const [searchEndpointValue, debounceHostValue, setSearchEndpointValue] = useDebouncedState(
  //   '',
  //   500,
  // );

  // const paramsEndpoint = {
  //   search: debounceHostValue,
  //   limit: 100,
  //   host_id: Number(host_id),
  // };

  // const {
  //   data: endpointData,
  //   isLoading: isLoadingEndpoint,
  //   fetchNextPage,
  //   hasNextPage,
  //   isFetchingNextPage,
  // } = useFetchHostEndpointManagementInfinite<HostEndpointType>(paramsEndpoint);

  // const allEndpoints = endpointData?.pages.flatMap((page) => page?.data) ?? [];

  // const convertedEndpointsOption = allEndpoints?.map((endpoint) => ({
  //   value: String(endpoint.id),
  //   label: endpoint.value,
  // }));

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
  };

  // usefull for set debounced search, need this to make it can apply debounce
  // reset to page 1 every search
  useEffect(() => {
    setFilter((prev) => ({ ...prev, search: debouncedValue, page: 1 }));
  }, [debouncedValue, setFilter]);

  // const handleEndpointSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const value = e.target.value;
  //   setSearchEndpointValue(value);
  // };

  return (
    <>
      <div className="flex flex-col md:flex-row items-center justify-between gap-3">
        <Input
          placeholder="Filter action name..."
          value={inputValue}
          onChange={handleInputChange}
          className="max-w-sm"
        />
      </div>
    </>
  );
};

export default HostActionManagementFilter;
