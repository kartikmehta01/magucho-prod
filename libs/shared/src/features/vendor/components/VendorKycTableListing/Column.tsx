import { ColumnDefinition, ColumnType } from '@/types';
import {
  KycListingItem,
  VendorKycStatus,
  VendorKycTableActions,
} from '../../types';
import {
  TableActionDescriptor,
  actionsRenderer,
} from '@/components/Table/ActionRenderers';
import { TableStatusText } from '@/components/Table/TableStatusText';
import Icon from '@/components/Icon';

// Assuming you have defined the columns like this:-
export const actionLabels: {
  [key in VendorKycTableActions]: TableActionDescriptor;
} = {
  [VendorKycTableActions.RESET_COUNT]: {
    label: 'Reset Count',
    color: 'black',
  },
  [VendorKycTableActions.NONE]: {
    label: '',
    color: '',
  },
};
export const statusLabels: {
  [key in VendorKycStatus]: TableActionDescriptor;
} = {
  [VendorKycStatus.NONE]: {
    label: '',
    color: 'black',
  },
  [VendorKycStatus.APPROVED]: {
    label: 'APPROVED',
    color: 'white',
    backgroundColor: '#006826',
  },
  [VendorKycStatus.REJECTED]: {
    label: 'REJECTED',
    color: 'white',
    backgroundColor: '#C30000',
  },
  [VendorKycStatus.PENDING]: {
    label: 'PENDING',
    color: 'white',
    backgroundColor: '#DB9636',
  },
};

export const VendorKycListingTableHeaders = (
  handleAction: (
    action: VendorKycTableActions,
    vendorKycItem: KycListingItem,
  ) => void,
): ReadonlyArray<ColumnDefinition<KycListingItem>> => {
  return [
    {
      name: 'idNumber',
      label: 'ID Number',
      width: '20%',
      type: ColumnType.text,
    },
    {
      name: 'kycType',
      label: 'KYC Type',
      width: '10%',
      type: ColumnType.text,
    },
    {
      name: 'count',
      label: 'Attempts',
      width: '5%',
      type: ColumnType.numeric,
      precision: 0,
    },
    {
      name: 'verificationStatus',
      label: 'Verification Status',
      width: '15%',
      type: ColumnType.custom,
      render: (item: KycListingItem): React.ReactNode => {
        const statusAction =
          statusLabels[item.verificationStatus as VendorKycStatus];
        if (statusAction) {
          return (
            <TableStatusText
              backgroundColor={statusAction.backgroundColor}
              color={statusAction.color}
              label={statusAction.label}
            />
          );
        }
        return <>-</>;
      },
    },
    {
      name: 'id',
      label: 'Actions',
      width: '10%',
      isShowTooltip: false,
      type: ColumnType.custom,
      render: (item: KycListingItem) => {
        return item?.count >= 5 &&
          item?.verificationStatus !== VendorKycStatus.APPROVED ? (
          <div
            onClick={() =>
              handleAction(VendorKycTableActions.RESET_COUNT, item)
            }
          >
            <Icon name={'reset'} width={25} height={25} />
          </div>
        ) : null;
      },
    },
  ];
};
