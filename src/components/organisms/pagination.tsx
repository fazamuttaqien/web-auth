import { Table } from '@tanstack/react-table';
import {
  BasePagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '../ui/base-pagination';
import { cn } from '@/lib/utils';

interface PaginationProps<Tdata> {
  table: Table<Tdata>;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const Pagination = <TData, _>({ table }: PaginationProps<TData>) => {
  const { pageIndex, pageSize } = table.getState().pagination;

  const totalRows = table.getRowCount();
  const totalPages = table.getPageCount();

  const renderPageNumbers = () => {
    const maxVisible = 5;
    const pages: (number | string)[] = [];

    const start = Math.max(1, pageIndex + 1 - 2);
    const end = Math.min(totalPages, start + maxVisible - 1);

    if (start > 1) {
      pages.push(1);
      if (start > 2) pages.push('...');
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (end < totalPages) {
      if (end < totalPages - 1) pages.push('...');
      pages.push(totalPages);
    }

    return pages;
  };

  const handleNextPage = () => {
    if (table.getCanNextPage()) {
      table.nextPage();
    }
  };

  const handlePrevPage = () => {
    if (table.getCanPreviousPage()) {
      table.previousPage();
    }
  };

  const from = pageIndex * pageSize + 1;
  const to = Math.min((pageIndex + 1) * pageSize, totalRows);

  return (
    <>
      <div className="flex items-center justify-end space-x-2 w-full">
        <div className="flex-1 text-sm text-muted-foreground">
          Showing {from} to {to} of {totalRows} entries
        </div>
        <div className="space-x-2">
          <BasePagination>
            <PaginationContent>
              <PaginationItem
                className={cn(
                  {
                    'cursor-pointer': table.getCanPreviousPage(),
                    'cursor-not-allowed': !table.getCanPreviousPage(),
                    'text-slate-500': !table.getCanPreviousPage(),
                  },
                  'select-none',
                )}
                onClick={handlePrevPage}
              >
                <PaginationPrevious />
              </PaginationItem>

              {renderPageNumbers().map((page: number | string, index) =>
                page === '...' ? (
                  <PaginationItem key={index}>
                    <PaginationEllipsis />
                  </PaginationItem>
                ) : (
                  <PaginationItem
                    className={cn('cursor-pointer select-none')}
                    key={index}
                    onClick={() => table.setPageIndex(Number(page) - 1)}
                  >
                    <PaginationLink isActive={page === pageIndex + 1}>{page}</PaginationLink>
                  </PaginationItem>
                ),
              )}
              <PaginationItem
                className={cn(
                  {
                    'cursor-pointer': table.getCanNextPage(),
                    'cursor-not-allowed': !table.getCanNextPage(),
                    'text-slate-500': !table.getCanNextPage(),
                  },
                  'select-none',
                )}
                aria-disabled={!table.getCanNextPage()}
                onClick={handleNextPage}
              >
                <PaginationNext />
              </PaginationItem>
            </PaginationContent>
          </BasePagination>
        </div>
      </div>
    </>
  );
};

export default Pagination;
