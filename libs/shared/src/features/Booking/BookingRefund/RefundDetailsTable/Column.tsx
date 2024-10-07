import { ColumnDefinition, ColumnType } from '@/types';
import { RefundRequestHistory, RefundRequestStatus } from '../../types';
import { RefundRequestStatusLabels } from '../RefundRequestTable/Column';
import { TableStatusText } from '@/components/Table/TableStatusText';
import { getStatusLabel } from 'lib/helper/functional';

export const RefundDetailsHistoryTableHeaders: ReadonlyArray<
  ColumnDefinition<RefundRequestHistory>
> = [
  {
    name: 'createdAt',
    label: 'Date&Time',
    width: '25%',
    type: ColumnType.date,
    isTime: true,
  },
  {
    name: 'status',
    label: 'Status',
    width: '20%',
    type: ColumnType.custom,
    render: (item: RefundRequestHistory): React.ReactNode => {
      const statusAction = getStatusLabel(
        RefundRequestStatusLabels,
        item.status,
      );
      if (statusAction) {
        return (
          <TableStatusText
            backgroundColor={statusAction?.backgroundColor}
            color={statusAction?.color}
            label={statusAction?.label}
          />
        );
      }
    },
  },
  {
    name: 'message',
    label: 'Remarks',
    width: '35%',
    type: ColumnType.text,
  },
  {
    name: 'createdByRole',
    label: 'Action By',
    width: '20%',
    type: ColumnType.text,
  },
];
