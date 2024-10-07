import { ColumnDefinition, ColumnType, TableFilterType } from '@/types';
import {
  ERefundStatusType,
  ERefundType,
  IRefundResp,
} from '@/features/Booking/types';

import { CURRENCY } from '@/constants';
import { GetOptionsFromEnum } from 'lib/helper/functional';
import { RefundStatusLabels } from '../../BookingRefundTable/Column';
import { TableStatusText } from '@/components/Table/TableStatusText';

export const RefundInfoTableHeaders: ReadonlyArray<
  ColumnDefinition<IRefundResp>
> = [
  {
    name: 'updatedAt',
    label: 'Issued On',
    width: '20%',
    type: ColumnType.date,
    isTime: true,
  },
  {
    name: 'amountRefunded',
    label: 'Refunded Amount',
    width: '20%',
    type: ColumnType.numeric,
    precision: 2,
    currency: CURRENCY.INR,
  },
  {
    name: 'refundPercentage',
    label: 'Refunded',
    width: '20%',
    type: ColumnType.custom,
    render: (item: IRefundResp) => {
      return <>{item?.refundPercentage ?? 0}%</>;
    },
  },
  {
    name: 'refundType',
    label: 'Refund Type',
    width: '20%',
    type: ColumnType.custom,
    options: GetOptionsFromEnum(ERefundType, 'Select status'),
    render: (item: IRefundResp): React.ReactNode => {
      const statusAction = RefundStatusLabels[item.refundType];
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
    name: 'status',
    label: 'Status',
    width: '20%',
    type: ColumnType.custom,
    options: GetOptionsFromEnum(ERefundStatusType, 'Select status'),
    render: (item: IRefundResp): React.ReactNode => {
      const statusAction = RefundStatusLabels[item.status];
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
];
