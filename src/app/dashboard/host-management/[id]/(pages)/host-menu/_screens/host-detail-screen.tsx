'use client';
import { useParams } from 'next/navigation';
import { Card } from '@/components/molecules/card';
import PageHeader from '@/components/molecules/header/page-header';
import { useFetchHostManagementById } from '@/services/host-management/action';
import { useToast } from '@/hooks/use-toast';
import { Copy } from 'lucide-react';
import { Button } from '@/components/atoms/button';
import { ApiResponse, HostManagementType } from '@/types/type';
import { HOST_MENU_PAGE } from '../_constant';

export function HostDetailScreen() {
  const { id } = useParams();
  const normalizedId = Array.isArray(id) ? id[0] : id;
  const { toast } = useToast();

  const { data } = useFetchHostManagementById<ApiResponse<Partial<HostManagementType>>>(
    normalizedId as string,
  );

  const handleCopyValue = (value: string, messageLabel: string) => {
    navigator.clipboard
      .writeText(value)
      .then(() => {
        toast({
          variant: 'success',
          title: 'Copied',
          description: `${messageLabel} copied to clipboard!`,
        });
      })
      .catch(() => {
        toast({
          variant: 'destructive',
          title: 'Copy Failed',
          description: `Failed to copy ${messageLabel}. Please try again.`,
        });
      });
  };

  return (
    <Card className="p-4 mt-5">
      <PageHeader title={HOST_MENU_PAGE.HEADER.title} description={HOST_MENU_PAGE.HEADER.desc} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
        <div className="flex flex-col gap-1 border border-slate-100 rounded-lg p-4">
          <h3 className="text-sm text-[#737373] font-medium">Host Name</h3>
          <div className="flex items-center">
            <p className="text-slate-600 font-semibold truncate">{data?.data?.name}</p>
            <Button
              variant="icon"
              onClick={() => handleCopyValue(data?.data?.name || '', 'Host Name')}
            >
              <Copy />
            </Button>
          </div>
        </div>
        <div className="flex flex-col gap-1 border border-slate-100 rounded-lg p-4">
          <h3 className="text-sm text-[#737373] font-medium">Host URL</h3>
          <div className="flex items-center">
            <p className="text-slate-600 font-semibold truncate">{data?.data?.value}</p>
            <Button
              variant="icon"
              onClick={() => handleCopyValue(data?.data?.value || '', 'Host Value')}
            >
              <Copy />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
