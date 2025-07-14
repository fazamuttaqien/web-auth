/* eslint-disable react-hooks/rules-of-hooks */
'use client';

import { CustomColumnDef, RequestExportType } from '@/types/type';
import { useDownloadFile } from '@/services/data-request-export/action';
import { convertFileName, normalizeLink, useFileAction } from '@/lib/utils';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

export const getColumns = (): CustomColumnDef<RequestExportType, unknown>[] => [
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
    accessorKey: 'request_datetime',
    header: 'Start Date',
    cell: ({ row }) => (
      <div className="capitalize truncate my-2">{row.getValue('request_datetime')}</div>
    ),
  },
  {
    accessorKey: 'ready_datetime',
    header: 'End Date',
    cell: ({ row }) => (
      <div className="capitalize truncate my-2">{row.getValue('ready_datetime')}</div>
    ),
  },
  {
    accessorKey: 'file_type',
    header: 'Type',
    cell: ({ row }) => <div className="capitalize truncate">{row.getValue('file_type')}</div>,
  },
  {
    accessorKey: 'file_format',
    header: 'Format',
    cell: ({ row }) => <div className="capitalize truncate">{row.getValue('file_format')}</div>,
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => <div className="truncate">{row.getValue('status')}</div>,
  },
  {
    accessorKey: 'username',
    header: 'Username',
    cell: ({ row }) => <div className="truncate">{row.getValue('username')}</div>,
  },
  {
    accessorKey: 'operation',
    header: 'Action',
    cell: ({ row }) => {
      const { toast } = useToast();
      const { handleDownload } = useFileAction(normalizeLink);

      const filename = row.original.filename;
      const status = row.getValue('status') as string;
      const isDownloadable = status === 'SUCCESS' && filename;

      const { refetch, isFetching, isError, isSuccess, data } = useDownloadFile(
        { filename },
        { enabled: false },
      );

      useEffect(() => {
        if (isSuccess && data) {
          handleDownload(data as string | Blob, convertFileName(filename) as string);
          toast({
            variant: 'success',
            title: 'Download Started',
            description: `File ${convertFileName(filename)} is being downloaded.`,
          });
        }
        if (isError) {
          toast({
            variant: 'destructive',
            title: 'Download Failed',
            description: 'Unable to download the file. Please try again.',
          });
        }
      }, [isSuccess, isError, data, filename, handleDownload, toast]);

      const handleDownloadClick = () => {
        if (!isDownloadable) {
          toast({
            variant: 'destructive',
            title: 'Download Unavailable',
            description: !filename ? 'Invalid filename.' : 'File is not ready for download.',
          });
          return;
        }
        refetch();
      };

      return (
        <button
          onClick={handleDownloadClick}
          disabled={!isDownloadable || isFetching}
          className={`px-3 py-1 rounded text-white transition-colors ${
            isDownloadable ? 'bg-blue-500 hover:bg-blue-600' : 'bg-gray-400'
          } disabled:opacity-50`}
        >
          {isFetching ? 'Downloading...' : 'Download'}
        </button>
      );
    },
  },
];
