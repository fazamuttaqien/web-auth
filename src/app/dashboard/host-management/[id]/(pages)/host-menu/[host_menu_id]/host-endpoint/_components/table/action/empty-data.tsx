import { TableCell } from '@/components/organisms/table';
import { useHostActionManagementStore } from '@/store/host/use-host-action-management-store';
import { CustomColumnDef, HostActionType } from '@/types/type';

export default function EmptyData({
  columns,
}: {
  columns: CustomColumnDef<HostActionType, unknown>[];
}) {
  const { filter } = useHostActionManagementStore();
  return (
    <TableCell colSpan={columns.length} className="h-52 text-center">
      <div className="flex flex-col">
        <h4 className="text-lg font-semibold">Host Action Data</h4>
        <p className="text-sm text-muted-foreground">
          {filter?.endpoint_id ? (
            'There is no registered host Action data yet'
          ) : (
            <>
              Please select row <strong>Endpoint</strong> to show the action data
            </>
          )}
        </p>
      </div>
    </TableCell>
  );
}
