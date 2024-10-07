import { BookedAssetHistory } from '../../../types';
import { ColumnDefinition, ColumnType } from '@/types';

import { TableStatusText } from '@/components/Table/TableStatusText';
import { statusLabels } from '@/features/Booking/constant/static';
import { getStatusLabel } from 'lib/helper/functional';

export const HistoryTableHeaders: ReadonlyArray<
  ColumnDefinition<BookedAssetHistory>
> = [
  {
    name: 'createdAt',
    label: 'Date & Time',
    width: '25%',
    type: ColumnType.date,
    isTime: true,
  },
  {
    name: 'bookingStatus',
    label: 'Status',
    width: '25%',
    type: ColumnType.custom,
    render: (item: BookedAssetHistory): React.ReactNode => {
      const statusAction = getStatusLabel(statusLabels, item.bookingStatus);
      if (statusAction) {
        return (
          <TableStatusText
            backgroundColor={statusAction.backgroundColor}
            color={statusAction.color}
            label={statusAction.label}
          />
        );
      }
    },
  },
  {
    name: 'remarks',
    label: 'Comments',
    width: '25%',
    type: ColumnType.text,
  },
  {
    name: 'fullName',
    label: 'Action By',
    width: '25%',
    type: ColumnType.text,
  },
];
