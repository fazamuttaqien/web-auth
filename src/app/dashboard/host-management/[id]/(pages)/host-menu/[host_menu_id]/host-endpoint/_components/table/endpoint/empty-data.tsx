import { TableCell } from '@/components/organisms/table';
import { CustomColumnDef, HostEndpointType } from '@/types/type';

export default function EmptyData({
  columns,
}: {
  columns: CustomColumnDef<HostEndpointType, unknown>[];
}) {
  return (
    <TableCell colSpan={columns.length} className="h-52 text-center">
      <div className="flex flex-col">
        <h4 className="text-lg font-semibold">Host Endpoint Data</h4>
        <p className="text-sm text-muted-foreground">
          There is no registered host Endpoint data yet
        </p>
      </div>
    </TableCell>
  );
}
