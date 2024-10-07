import { ColumnDefinition, ColumnType } from '@/types';
import {
  TableActionDescriptor,
  actionsRenderer,
} from '@/components/Table/ActionRenderers';

import { PriceOptionResp } from '@/types';
import { PriceOptiontManagementAction } from '../../../types';
import { transformType } from '@/types';
import { CURRENCY } from 'constants/static';

// Assuming you have defined the columns like this:-
export const actionLabels: {
  [key in PriceOptiontManagementAction]: TableActionDescriptor;
} = {
  [PriceOptiontManagementAction.UPDATE]: {
    label: 'EDIT',
    color: 'black',
  },
  [PriceOptiontManagementAction.DELETE]: {
    label: 'DELETE',
    color: 'black',
  },
  [PriceOptiontManagementAction.NONE]: {
    label: 'NONE',
    color: 'black',
    isDisabled: true,
  },
};

export const PriceOptionTableHeaders: ReadonlyArray<
  ColumnDefinition<PriceOptionResp>
> = [
  {
    name: 'name',
    label: 'Name',
    width: 200,
    type: ColumnType.text,
    transform: transformType.BOLD,
  },
  {
    name: 'description',
    label: 'Description',
    width: 200,
    type: ColumnType.text,
    transform: transformType.SHORTEN,
  },
  {
    name: 'price',
    label: 'Price',
    width: 200,
    type: ColumnType.numeric,
    precision: 2,
    currency: CURRENCY.INR,
  },
  {
    name: 'isDefault',
    label: 'Default',
    width: 200,
    type: ColumnType.custom,
    render: (item: PriceOptionResp): React.ReactNode => {
      return <p>{`${item?.isDefault ? 'Yes' : 'No'}`}</p>;
    },
  },
  {
    name: 'id',
    label: 'Actions',
    width: 100,
    isShowTooltip: false,
    type: ColumnType.custom,
    render: actionsRenderer<PriceOptionResp, PriceOptiontManagementAction>(
      actionLabels,
    ),
  },
];
