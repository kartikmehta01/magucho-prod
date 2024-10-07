import {
  ColumnDefinition,
  ColumnType,
  ReferralResp,
  TableFilterType,
  transformType,
} from '@/types';
import {
  TableActionDescriptor,
  actionsRenderer,
} from '@/components/Table/ActionRenderers';
import { sourceFilterOptions, sourceLabels } from '../../constants';

import { ApprovedManagementAction } from '../../types';
import { AssetNameRenderer } from './AssetNameRenderer';

export const actionLabels: {
  [key in ApprovedManagementAction]: TableActionDescriptor;
} = {
  [ApprovedManagementAction.VIEW]: {
    label: 'View Details',
    color: 'black',
  },
  [ApprovedManagementAction.VIEW_HISTORY]: {
    label: 'View History',
    color: 'black',
  },
  [ApprovedManagementAction.NONE]: {
    label: 'NONE',
    color: 'black',
    isDisabled: true,
  },
};

export const ReferralApprovedHeader: ReadonlyArray<
  ColumnDefinition<ReferralResp>
> = [
  {
    name: 'fullName',
    label: 'User Name',
    width: '15%',
    type: ColumnType.text,
    filterType: TableFilterType.text,
  },
  {
    name: 'assetName',
    label: 'Asset Name',
    width: '20%',
    type: ColumnType.custom,
    filterType: TableFilterType.text,
    render: (item: ReferralResp): React.ReactNode => (
      <AssetNameRenderer item={item} />
    ),
  },
  {
    name: 'source',
    label: 'Source',
    width: '15%',
    type: ColumnType.custom,
    filterType: TableFilterType.select,
    options: sourceFilterOptions,
    disabledOption: 'TableFilterType.select',
    render: (item: ReferralResp): React.ReactNode => {
      const sourceLabel = sourceLabels[item?.source];
      return <>{sourceLabel ?? '-'}</>;
    },
  },
  {
    name: 'email',
    label: 'User Email',
    width: '20%',
    type: ColumnType.text,
    filterType: TableFilterType.text,
    transform: transformType.SHORTEN,
  },
  {
    name: 'updatedAt',
    label: 'Date of Approval',
    width: '15%',
    type: ColumnType.date,
    sortable: true,
  },
  {
    name: 'id',
    label: 'Actions',
    width: '10%',
    isShowTooltip: false,
    type: ColumnType.custom,
    render: actionsRenderer<ReferralResp, ApprovedManagementAction>(
      actionLabels,
    ),
  },
];
