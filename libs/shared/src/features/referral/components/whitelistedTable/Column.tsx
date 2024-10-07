import {
  ColumnDefinition,
  ColumnType,
  ReferralResp,
  ReferralSourceType,
  TableFilterType,
  transformType,
} from '@/types';
import { Dispatch, SetStateAction } from 'react';

import { AssetNameRenderer } from '../approvedTable/AssetNameRenderer';
import { GetOptionsFromEnum } from 'lib/helper/functional';
import {
  TableActionDescriptor,
  actionsRenderer,
} from '@/components/Table/ActionRenderers';
import { WhitelistedManagementAction } from '../../types';

// Assuming you have defined the columns like this:-
export const actionLabels: {
  [key in WhitelistedManagementAction]: TableActionDescriptor;
} = {
  [WhitelistedManagementAction.VIEW_HISTORY]: {
    label: 'View History',
    color: 'black',
  },
  [WhitelistedManagementAction.DELETE]: {
    label: 'DELETE',
    color: 'black',
  },
  [WhitelistedManagementAction.NONE]: {
    label: 'NONE',
    color: 'black',
    isDisabled: true,
  },
};

export function getWhitelistHeaders(
  setTableRefetch: Dispatch<SetStateAction<boolean>>,
): readonly ColumnDefinition<ReferralResp>[] {
  const WhitelistedHeader: ReadonlyArray<ColumnDefinition<ReferralResp>> = [
    {
      name: 'email',
      label: 'User Email',
      width: '20%',
      type: ColumnType.text,
      transform: transformType.SHORTEN,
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
      name: 'fullName',
      label: 'User Name',
      width: '15%',
      type: ColumnType.text,
      filterType: TableFilterType.text,
    },
    {
      name: 'updatedAt',
      label: 'Whitelisted Date',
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
      render: actionsRenderer<ReferralResp, WhitelistedManagementAction>(
        actionLabels,
      ),
    },
  ];
  return WhitelistedHeader;
}
