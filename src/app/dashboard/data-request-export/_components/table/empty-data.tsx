import { TableCell } from '@/components/organisms/table';
import { CustomColumnDef, RequestExportType } from '@/types/type';

interface IEmptyData {
  columns: CustomColumnDef<RequestExportType, unknown>[];
}
export default function EmptyData({ columns }: IEmptyData) {
  return (
    <TableCell colSpan={columns.length} className="h-52 text-center">
      <div className="flex flex-col">
        <h4 className="text-lg font-semibold">Data Request Export</h4>
        <p className="text-sm text-muted-foreground">
          There is no data yet.
          <br />
        </p>
      </div>
    </TableCell>
  );
}
