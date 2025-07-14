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
import { CustomColumnDef, PaginationType } from '@/types/type';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/atoms/skeleton';
import { Card, CardFooter, CardHeader } from '@/components/molecules/card';
import CustomPagination from '@/components/organisms/custom-pagination';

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
  // cellRowExpand?: React.ReactNode;
  cellRowExpand?: (row: TData) => React.ReactNode;
}

export function PermissionTable<TData, Tvalue>({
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
  const [, setClickedRow] = React.useState<TData | null>(null);
  const [expandedRows, setExpandedRows] = React.useState<TData[]>([]);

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

  // handle the permission inifnite fetching
  React.useEffect(() => {
    if (data.length > 0 && expandedRows.length === 0) {
      setExpandedRows(data);
    }
  }, [data, expandedRows]);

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
              table.getRowModel().rows.map((row) => {
                const isExpanded = expandedRows.includes(row.original);

                return (
                  <React.Fragment key={row.id}>
                    <TableRow
                      data-state={row.getIsSelected() && 'selected'}
                      onClick={() => {
                        if (props.onRowClick) {
                          props.onRowClick(row.original);
                          // setClickedRow(row.original);
                        }
                        setExpandedRows((prev) => {
                          const isAlreadyExpanded = prev.includes(row.original);
                          if (isAlreadyExpanded) {
                            return prev.filter((item) => item !== row.original); // collapse
                          } else {
                            return [...prev, row.original]; // expand
                          }
                        });
                      }}
                      className={cn(
                        props.onRowClick && 'cursor-pointer hover:bg-muted/30 select-none',
                      )}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id} className={cell.column.columnDef.meta?.className}>
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </TableCell>
                      ))}
                    </TableRow>
                    {isExpanded && (
                      <TableRow>
                        <TableCell className="w-full bg-slate-50" colSpan={columns.length}>
                          {props.cellRowExpand?.(row.original)}
                        </TableCell>
                      </TableRow>
                    )}
                  </React.Fragment>
                );
              })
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
