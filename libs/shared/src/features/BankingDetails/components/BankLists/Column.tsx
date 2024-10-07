import { BankListingActionManagment, BankListingItem } from '../../types';
import { ColumnDefinition, ColumnType, transformType } from '@/types';
import {
  TableActionDescriptor,
  actionsRenderer,
} from '@/components/Table/ActionRenderers';

import CheckBox from '@/elements/CheckBox';

export const actionLabels: {
  [key in BankListingActionManagment]: TableActionDescriptor;
} = {
  [BankListingActionManagment.NONE]: {
    label: 'NONE',
    color: 'black',
    isDisabled: true,
  },
  [BankListingActionManagment.EDIT]: {
    label: 'EDIT',
    color: 'black',
  },
  [BankListingActionManagment.DELETE]: {
    label: 'DELETE',
    color: 'black',
  },
};

export const BankDetailsTableHeader: ReadonlyArray<
  ColumnDefinition<BankListingItem>
> = [
  {
    name: 'bankName',
    label: 'Bank Name',
    width: '20%',
    type: ColumnType.text,
  },
  {
    name: 'accountNumber',
    label: 'Accounts number',
    width: '20%',
    type: ColumnType.text,
  },
  {
    name: 'accountType',
    label: 'Accounts Type',
    width: '10%',
    type: ColumnType.text,
  },
  {
    name: 'ifscCode',
    label: 'IFSC Code',
    width: '15%',
    type: ColumnType.text,
    transform: transformType.UPPERCASE,
  },
  {
    name: 'accountHolder',
    label: 'Account Holders',
    width: '15%',
    type: ColumnType.text,
  },
  {
    name: 'isPrimary',
    label: 'Is Primary',
    width: '10%',
    type: ColumnType.custom,
    render: (item: BankListingItem): React.ReactNode => {
      return <>{item.isPrimary ? 'Yes' : 'No'}</>;
    },
  },
  {
    name: 'id',
    label: 'Actions',
    width: '10%',
    isShowTooltip: false,
    type: ColumnType.custom,
    render: actionsRenderer<BankListingItem, BankListingActionManagment>(
      actionLabels,
    ),
  },
];
