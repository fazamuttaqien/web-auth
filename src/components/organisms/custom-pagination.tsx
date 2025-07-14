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
import { PaginationType } from '@/types/type';
import { useEffect } from 'react';

interface PaginationProps<Tdata> {
  table: Table<Tdata>;
  pagination?: PaginationType;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const CustomPagination = <TData, _>({ table, pagination }: PaginationProps<TData>) => {
  const currentPage = table.getState().pagination.pageIndex;
  const totalPages = pagination?.total_page ?? 0;

  const renderPageNumbers = () => {
    const pages: (number | string)[] = [];
    if (totalPages <= 1) return pages;

    if (currentPage > 2) {
      pages.push('...');
    }
    const startPage = Math.max(2, currentPage);
    const endPage = Math.min(totalPages - 1, currentPage + 2);

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    if (endPage < totalPages - 1) {
      pages.push('...');
    }

    if (totalPages > 1) {
      pages.push(totalPages);
    }

    return pages;
  };

  const handleNextPage = () => {
    if (table.getCanNextPage()) {
      table.setPageIndex(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (table.getCanPreviousPage()) {
      table.setPageIndex(currentPage - 1);
    }
  };

  // handle empty data show if last row in the current pagination
  useEffect(() => {
    // e.g total 11, and after delete if not using this its still on the page 2 instead page 1
    if (currentPage + 1 > totalPages && totalPages > 0) {
      table.setPageIndex(totalPages - 1);
    }
  }, [currentPage, table, totalPages]);

  return (
    <div className="flex flex-col md:flex-row items-center justify-between w-full">
      <div className="text-sm text-muted-foreground whitespace-nowrap ">
        Showing {pagination?.from ?? 0} to {pagination?.to ?? 0} of {pagination?.total ?? 0} entries
      </div>
      <BasePagination>
        <PaginationContent>
          <PaginationItem
            className={cn(
              'select-none',
              table.getCanPreviousPage() ? 'cursor-pointer' : 'cursor-not-allowed text-slate-500',
            )}
            onClick={handlePrevPage}
          >
            <PaginationPrevious />
          </PaginationItem>

          <PaginationItem
            className="cursor-pointer select-none"
            onClick={() => table.setPageIndex(0)}
          >
            <PaginationLink isActive={currentPage === 0}>1</PaginationLink>
          </PaginationItem>

          {renderPageNumbers().map((page, index) =>
            page === '...' ? (
              <PaginationItem key={index}>
                <PaginationEllipsis />
              </PaginationItem>
            ) : (
              <PaginationItem
                key={index}
                className="cursor-pointer select-none"
                onClick={() => table.setPageIndex(Number(page) - 1)}
              >
                <PaginationLink isActive={Number(page) === currentPage + 1}>{page}</PaginationLink>
              </PaginationItem>
            ),
          )}

          <PaginationItem
            className={cn(
              'select-none',
              table.getCanNextPage() ? 'cursor-pointer' : 'cursor-not-allowed text-slate-500',
            )}
            onClick={handleNextPage}
          >
            <PaginationNext />
          </PaginationItem>
        </PaginationContent>
      </BasePagination>
    </div>
  );
};

export default CustomPagination;
