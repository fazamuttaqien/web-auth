import { Button } from '@/components/atoms/button';
import { Label } from '@/components/atoms/label';
import { DateRangePicker } from '@/components/ui/date-picker-range';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { formatDateLog } from '@/lib/utils';
import { Download, XCircleIcon } from 'lucide-react';
import { useState } from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useSession } from 'next-auth/react';
import { useExportLogActivity } from '@/services/export/action';
import { useToast } from '@/hooks/use-toast';

type FormatType = 'doc' | 'excel' | 'pdf';

const formatData = ['doc', 'excel', 'pdf'];

export default function ExportLogActivity() {
  const { data: session } = useSession();
  const { toast } = useToast();

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [isOpenFilter, setIsOpenFilter] = useState(false);
  const [formatFile, setFormatFile] = useState<FormatType | string | undefined>(undefined);

  const handleDateRangeUpdate = (values: {
    range: { from?: Date; to?: Date };
    rangeCompare?: { from?: Date; to?: Date };
  }) => {
    const { from, to } = values.range;
    setStartDate(from ? formatDateLog(from) : '');
    setEndDate(to ? formatDateLog(to) : '');
  };

  const handleFormatChange = (value: string) => {
    setFormatFile(value as FormatType);
  };

  const handleToggleFilter = () => {
    setIsOpenFilter((prev) => !prev);
  };
  const handleCloseFilter = () => {
    setIsOpenFilter(false);
  };

  const canExport = !!formatFile && !!startDate && !!endDate;

  const { mutate, isPending } = useExportLogActivity();

  const handleExport = () => {
    if (!formatFile || !startDate || !endDate) {
      toast({
        variant: 'default',
        title: 'Cannot Export Data',
        description: 'Please fill all the filter!',
      });
      return;
    }

    const params = {
      start_date: startDate,
      end_date: endDate,
      format: formatFile,
      username: session?.user?.name,
    };

    mutate(params, {
      onSuccess: () => {
        toast({
          variant: 'success',
          title: 'Export request submitted successfully',
          description:
            'Please check the report page for the export status and download your file when ready.',
        });
        // reset the form
        setStartDate('');
        setEndDate('');
        setFormatFile('');
        handleCloseFilter();
      },
      onError: () => {
        toast({
          variant: 'destructive',
          title: 'Export request failed',
          description: 'An error occurred while submitting your export request. Please try again.',
        });
      },
    });
  };

  return (
    <>
      <Popover open={isOpenFilter} onOpenChange={setIsOpenFilter}>
        <PopoverTrigger asChild>
          <Button
            onClick={handleToggleFilter}
            className="flex items-center gap-2"
            variant="primary"
          >
            <Download />
            <span>Export Logs</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent side="bottom" align="end" className="w-full md:w-96">
          <div className="flex flex-col gap-1">
            <div className="w-full flex justify-between items-center">
              <h3 className="capitalize font-semibold">Export Logs</h3>
              <Button onClick={handleCloseFilter} className="p-1 text-black" variant="icon">
                <XCircleIcon />
              </Button>
            </div>
            <p className="text-sm text-[#262626]">
              Choose format file and date range before exporting
            </p>
          </div>
          <div className="grid gap-4">
            <div className="grid gap-2 mt-5">
              <div className="grid grid-cols-1 items-center gap-2">
                <Label htmlFor="width">Date Range</Label>
                <DateRangePicker
                  isCustomLabel={true}
                  onUpdate={handleDateRangeUpdate}
                  align="start"
                  locale="id"
                />
              </div>
              <div className="grid grid-cols-1 items-center gap-2 mt-4">
                <Label>Format File</Label>
                <RadioGroup
                  value={formatFile}
                  onValueChange={handleFormatChange}
                  className="space-y-2 w-full"
                >
                  {formatData.map((item) => (
                    <label
                      key={item}
                      htmlFor={item}
                      className="cursor-pointer text-sm text-[#262626] border rounded-xl py-3 px-4 flex items-center justify-between"
                    >
                      <span className="capitalize">{item}</span>
                      <RadioGroupItem value={item} id={item} className="ml-2" />
                    </label>
                  ))}
                </RadioGroup>
              </div>
              <div className="grid grid-cols-1 w-full">
                <Button
                  onClick={handleExport}
                  className="flex items-center gap-2 font-semibold"
                  variant="primary"
                  disabled={isPending || !canExport}
                >
                  <Download className="font-bold" />
                  <span>{isPending ? 'Exporting logs' : 'Export Logs'}</span>
                </Button>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
}
