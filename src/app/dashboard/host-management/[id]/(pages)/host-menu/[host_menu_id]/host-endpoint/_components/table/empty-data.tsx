import { TableCell } from '@/components/organisms/table';
import { CustomColumnDef, HostMenuType } from '@/types/type';

export default function EmptyData({
  columns,
}: {
  columns: CustomColumnDef<HostMenuType, unknown>[];
}) {
  return (
    <TableCell colSpan={columns.length} className="h-52 text-center">
      <div className="flex flex-col">
        <h4 className="text-lg font-semibold">Host Menu Data</h4>
        <p className="text-sm text-muted-foreground">There is no registered host menu data yet</p>
      </div>
    </TableCell>
  );
}
