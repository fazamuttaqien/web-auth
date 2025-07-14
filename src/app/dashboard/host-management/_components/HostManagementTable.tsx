import { Skeleton } from '@/components/atoms/skeleton';
import { Card, CardFooter, CardHeader } from '@/components/molecules/card';
import Pagination from '@/components/organisms/pagination';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/organisms/table';
import { cn } from '@/lib/utils';
import { CustomColumnDef } from '@/types/type';
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  PaginationState,
  SortingState,
  Updater,
  useReactTable,
} from '@tanstack/react-table';

interface AdvancedDataTableProps<TData> {
  data: TData[];
  columns: ColumnDef<TData>[];
  isLoading?: boolean;
  totalPages?: number;
  filter?: (table: ReturnType<typeof useReactTable<TData>>) => React.ReactNode;
  pagination?: PaginationState;
  onPaginationChange?: (updaterOrValue: Updater<PaginationState>) => void;
  sorting?: SortingState;
  onSortingChange?: (updater: Updater<SortingState>) => void;
  customEmpty?: React.ReactNode;
}

export function HostManagementTable<TData>({
  data,
  columns,
  isLoading,
  totalPages,
  filter,
  pagination,
  onPaginationChange,
  sorting,
  onSortingChange,
  customEmpty,
}: AdvancedDataTableProps<TData>) {
  const table = useReactTable({
    data,
    columns,
    manualPagination: true,
    pageCount: totalPages,
    manualSorting: true,
    state: {
      pagination,
      sorting,
    },
    onPaginationChange: onPaginationChange,
    onSortingChange: onSortingChange,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const renderLoading = () => {
    return Array.from({ length: 3 }).map((_, i) => (
      <TableRow key={i}>
        <TableCell colSpan={columns.length}>
          <Skeleton className="w-full h-10" />
        </TableCell>
      </TableRow>
    ));
  };

  return (
    <Card className="w-full">
      {filter && <CardHeader>{filter(table)}</CardHeader>}
      <div className="border-b border-t">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const headClassName = (
                    header.column.columnDef as CustomColumnDef<unknown, unknown>
                  ).headClassName;
                  return (
                    <TableHead className={cn(headClassName)} key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {isLoading ? (
              renderLoading()
            ) : table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                {customEmpty ? (
                  customEmpty
                ) : (
                  <TableCell colSpan={columns.length} className="h-24 text-center">
                    No results found.
                  </TableCell>
                )}
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <CardFooter className="w-full p-5">
        <Pagination table={table} />
      </CardFooter>
    </Card>
  );
}
