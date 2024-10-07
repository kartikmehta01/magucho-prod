import { ColumnDefinition, ColumnType } from '@/types';
import { StatusHistory } from '@/features/experience/types';
import { getStatusLabel } from 'lib/helper/functional';
import { AssetStatusLabels } from 'constants/static';
import { TableStatusText } from '../Table/TableStatusText';

export const StatusHistoryHeaders = (): ReadonlyArray<
  ColumnDefinition<StatusHistory>
> => [
  {
    name: 'status',
    label: 'Status',
    width: '25%',
    type: ColumnType.custom,
    render: (item: StatusHistory): React.ReactNode => {
      const statusAction = getStatusLabel(AssetStatusLabels, item.status);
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
    name: 'remarks',
    label: 'Remarks',
    width: '55%',
    type: ColumnType.text,
  },
  {
    name: 'createdAt',
    label: 'Created On',
    width: '20%',
    type: ColumnType.date,
  },
];
