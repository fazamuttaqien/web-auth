/* eslint-disable react-hooks/rules-of-hooks */
'use client';

import { CustomColumnDef, RequestExportType } from '@/types/type';
import { useDownloadFile } from '@/services/data-request-export/action';
import { convertFileName, normalizeLink, convertDateStringToGMT7 } from '@/lib/utils';

import { useToast } from '@/hooks/use-toast';
import { useFileAction } from '@/hooks/use-file-action';

const DownloadAction = ({ filename, status }: { filename: string; status: string }) => {
  const { toast } = useToast();
  const { handleDownload } = useFileAction(normalizeLink);
  const isDownloadable = status === 'SUCCESS' && filename;
  const { mutate, isPending } = useDownloadFile();

  const handleDownloadClick = () => {
    if (!isDownloadable) {
      toast({
        variant: 'destructive',
        title: 'Download Unavailable',
        description: !filename ? 'Invalid filename.' : 'File is not ready for download.',
      });
      return;
    }

    mutate(
      { filename },
      {
        onSuccess: (data) => {
          if (data) {
            handleDownload(data as string | Blob, convertFileName(filename) as string);
            toast({
              variant: 'success',
              title: 'Download Started',
              description: `File ${convertFileName(filename)} is being downloaded.`,
            });
          }
        },
        onError: () => {
          toast({
            variant: 'destructive',
            title: 'Download Failed',
            description: 'Unable to download the file. Please try again.',
          });
        },
      },
    );
  };

  return (
    <button
      onClick={handleDownloadClick}
      disabled={!isDownloadable || isPending}
      className={`px-3 py-1 rounded text-white transition-colors ${
        isDownloadable ? 'bg-blue-500 hover:bg-blue-600' : 'bg-gray-400'
      } disabled:opacity-50`}
    >
      {isPending ? 'Downloading...' : 'Download'}
    </button>
  );
};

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
      <div className="capitalize truncate my-2">
        {convertDateStringToGMT7(row.getValue('request_datetime') as string)}
      </div>
    ),
  },
  {
    accessorKey: 'ready_datetime',
    header: 'End Date',
    cell: ({ row }) => (
      <div className="capitalize truncate my-2">
        {convertDateStringToGMT7(row.getValue('ready_datetime') as string)}
      </div>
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
    cell: ({ row }) => (
      <DownloadAction filename={row.original.filename} status={row.getValue('status') as string} />
    ),
  },
];
