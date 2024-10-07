import { PaymentType, PayoutStatusType, TransactionsType } from '../../types';

import { TableActionDescriptor } from '@/components/Table/ActionRenderers';
import { statusColors } from 'constants/static';

export const PaymentTypeOptions = [
  { label: 'Select Payment Mode', value: '' },
  { label: 'NEFT', value: PaymentType.NEFT },
  { label: 'NET BANKING', value: PaymentType.NET_BANKING },
  { label: 'UPI', value: PaymentType.UPI },
  { label: 'OTHER', value: PaymentType.OTHER },
];
export const TransactionsTypeOptions = [
  { label: 'Select Transaction Type', value: '' },
  { label: 'Bookings', value: TransactionsType.BOOKINGS },
  { label: 'Refund', value: TransactionsType.REFUNDS },
];
export const PayoutStatusOptions = [
  { label: 'Select Status', value: '' },
  { label: 'Draft', value: PayoutStatusType.DRAFT },
  { label: 'Processed', value: PayoutStatusType.PROCESSED },
];
export const PayoutStatusLabels: {
  [key in PayoutStatusType]: TableActionDescriptor;
} = {
  [PayoutStatusType.DRAFT]: {
    label: 'Draft',
    color: statusColors.DRAFT.color,
    backgroundColor: statusColors.DRAFT.backgroundColor,
  },
  [PayoutStatusType.PROCESSED]: {
    label: 'Published',
    color: statusColors.PUBLISHED.color,
    backgroundColor: statusColors.PUBLISHED.backgroundColor,
  },
};
export const NOT_AVAILABLE_MESSAGE = 'Not Available';
