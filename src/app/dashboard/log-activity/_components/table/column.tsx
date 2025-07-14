'use client';
import { formatDate } from '@/lib/utils';
import { CustomColumnDef, LogActivityType } from '@/types/type';

export const getColumns = (): CustomColumnDef<LogActivityType, unknown>[] => [
  {
    id: 'number',
    header: 'No.',
    cell: ({ row, table }) => {
      const currentPage = table.getState().pagination.pageIndex;
      const pageSize = table.getState().pagination.pageSize;
      return <span className="ml-2">{currentPage * pageSize + row.index + 1}.</span>;
    },
  },
  {
    accessorKey: 'username',
    header: 'Username',
    cell: ({ row }) => <div className="capitalize truncate my-2">{row.getValue('username')}</div>,
  },
  {
    accessorKey: 'timestamp',
    header: 'Timestamp',
    cell: ({ row }) => (
      <div className="capitalize truncate">{formatDate(row.getValue('timestamp'))}</div>
    ),
  },
  {
    accessorKey: 'operation',
    header: 'action',
    cell: ({ row }) => <div className="truncate">{row.getValue('operation')}</div>,
  },
  {
    accessorKey: 'model',
    header: 'Module',
    cell: ({ row }) => <div className="truncate">{row.getValue('model')}</div>,
  },
];
