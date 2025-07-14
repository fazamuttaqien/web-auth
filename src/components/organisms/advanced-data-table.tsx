import * as React from 'react';
import {
  ColumnFiltersState,
  SortingState,
  Table as ITable,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/organisms/table';
// import Pagination from '@/components/organisms/pagination';
import { CustomColumnDef, PaginationType } from '@/types/type';
import { cn } from '@/lib/utils';
import { Skeleton } from '../atoms/skeleton';
import { Card, CardFooter, CardHeader } from '../molecules/card';
import CustomPagination from './custom-pagination';

interface DataTableProps<TData, TValue> {
  columns: CustomColumnDef<TData, TValue>[];
  data: TData[] | [];
  filter?: (table: ITable<TData>) => React.ReactNode;
  isError?: boolean;
  isRefetching?: boolean;
  isLoading?: boolean;
  customEmpty?: React.ReactNode;
  toolbar?: (table: ITable<TData>) => React.ReactNode;
  pagination?: PaginationType;
  onRowClick?: (row: TData) => void;
  clickedRow?: TData | null;
}

export function AdvancedDataTable<TData, Tvalue>({
  columns,
  data,
  filter,
  pagination,
  // toolbar,
  clickedRow: externalClickedRow, //this for sync data state global into local
  ...props
}: DataTableProps<TData, Tvalue>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});
  const [clickedRow, setClickedRow] = React.useState<TData | null>(null);
  // handle pagination (in the tanstack start from 0 instead of 1)
  const pageIndex = (pagination?.page ?? 1) - 1;
  const pageSize = pagination?.limit ?? 10;

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    manualPagination: true,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      pagination: {
        pageIndex,
        pageSize,
      },
    },
    pageCount: pagination?.total_page,
    onPaginationChange: (updater) => {
      const newState = typeof updater === 'function' ? updater({ pageIndex, pageSize }) : updater;
      const newPage = newState.pageIndex + 1;
      if (pagination?.onPageChange) {
        // this function will pass from parent
        pagination.onPageChange(newPage);
      }
    },
  });

  // sync local state with externalClickedRow prop, if provided
  React.useEffect(() => {
    if (externalClickedRow === undefined) return; // no external control
    setClickedRow(externalClickedRow);
  }, [externalClickedRow]);

  // checking the selected row (checkbox)
  // const selectedRows = table?.getSelectedRowModel()?.rows;
  // const hasSelectedRows = selectedRows.length > 0;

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
      {/* is filter exists */}
      {filter && <CardHeader className="p-3">{filter(table)}</CardHeader>}
      {/* TODO: fix component cycle not updated when the dom is mounted */}
      {/* {toolbar && (
        <div
          className={cn(
            'transition-all duration-300 overflow-hidden px-5',
            hasSelectedRows ? 'max-h-40 opacity-100 py-3' : 'max-h-0 opacity-0 py-0',
          )}
        >
          {hasSelectedRows && toolbar?.(table)}
        </div>
      )} */}
      <div className="border-t border-b">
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
            {props.isLoading ? (
              renderLoading()
            ) : table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && 'selected'}
                  onClick={() => {
                    if (props.onRowClick) {
                      props.onRowClick(row.original);
                      setClickedRow(row.original);
                    }
                  }}
                  className={cn(
                    props.onRowClick && 'cursor-pointer hover:bg-muted/30',
                    clickedRow === row.original && 'bg-yellow-100/50 hover:bg-yellow-100/50',
                  )}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className={cell.column.columnDef.meta?.className}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                {props.customEmpty ? (
                  props.customEmpty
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
        {/* <Pagination table={table}  /> */}
        <CustomPagination table={table} pagination={pagination} />
      </CardFooter>
    </Card>
  );
}
