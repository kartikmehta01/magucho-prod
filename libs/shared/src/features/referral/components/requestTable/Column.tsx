import {
  ColumnDefinition,
  ColumnType,
  ReferralResp,
  TableFilterType,
} from '@/types';
import { Dispatch, SetStateAction } from 'react';
import {
  TableActionDescriptor,
  actionsRenderer,
} from '@/components/Table/ActionRenderers';

import { AssetNameRenderer } from '../approvedTable/AssetNameRenderer';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { PRODUCTIMAGE } from '@/assets/images';
import { RequestsManagementAction } from '../../types';
import UserRequestModal from '../modals/UserRequestModal';
import { sourceLabels } from '../../constants';

export const actionLabels: {
  [key in RequestsManagementAction]: TableActionDescriptor;
} = {
  [RequestsManagementAction.APPROVE]: {
    label: 'Approve',
    color: 'black',
  },
  [RequestsManagementAction.DENY]: {
    label: 'Deny',
    color: 'black',
  },
  [RequestsManagementAction.VIEW_HISTORY]: {
    label: 'View History',
    color: 'black',
  },
  [RequestsManagementAction.NONE]: {
    label: 'NONE',
    color: 'black',
    isDisabled: true,
  },
};

export function getHeaders(
  setTableRefetch: Dispatch<SetStateAction<boolean>>,
): readonly ColumnDefinition<ReferralResp>[] {
  const ReferralRequestsHeader: ReadonlyArray<ColumnDefinition<ReferralResp>> =
    [
      {
        name: 'primaryImagePublicUrl',
        label: 'Asset Image',
        width: '10%',
        type: ColumnType.custom,
        isShowTooltip: false,
        render: (item: ReferralResp): React.ReactNode => {
          return (
            <ImageWithPlaceholder
              src={item?.primaryImagePublicUrl || PRODUCTIMAGE}
              width={100}
              height={100}
              alt="Picture"
              className="product-image"
            />
          );
        },
      },
      {
        name: 'fullName',
        label: 'Request',
        width: '20%',
        type: ColumnType.custom,
        filterType: TableFilterType.text,
        render: (item: ReferralResp): React.ReactNode => {
          return (
            <UserRequestModal
              preText="By"
              item={item}
              setTableRefetch={setTableRefetch}
            />
          );
        },
      },
      {
        name: 'assetName',
        label: 'Asset Name',
        width: '15%',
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
        render: (item: ReferralResp): React.ReactNode => {
          const sourceLabel = sourceLabels[item?.source];
          return <>{sourceLabel ?? '-'}</>;
        },
      },
      {
        name: 'email',
        label: 'User Email',
        width: '15%',
        type: ColumnType.text,
        filterType: TableFilterType.text,
      },
      {
        name: 'updatedAt',
        label: 'Date',
        width: '15%',
        type: ColumnType.date,
        sortable: true,
      },
      {
        name: 'id',
        label: 'Actions',
        width: '10%',
        type: ColumnType.custom,
        isShowTooltip: false,
        render: actionsRenderer<ReferralResp, RequestsManagementAction>(
          actionLabels,
        ),
      },
    ];
  return ReferralRequestsHeader;
}
