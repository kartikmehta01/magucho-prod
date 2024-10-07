import {
  ColumnDefinition,
  ColumnType,
  TableFilterType,
  transformType,
} from '@/types';
import { GetOptionsFromEnum, getStatusLabel } from 'lib/helper/functional';
import {
  RequestManagementAction,
  StatusManagementActionVendor,
  VendorListingItem,
  VendorManagementAction,
  VendorStatusBaseActions,
} from '../../types';
import {
  TableActionDescriptor,
  actionsRenderer,
} from '@/components/Table/ActionRenderers';

import { ADMIN_ENDPOINTS } from 'constants/endpoints';
import { BGTILE } from '@/assets/images';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { OptionsProps } from '@/elements/Select';
import { TableStatusText } from '@/components/Table/TableStatusText';
import { statusColors, TYPE_OF_ORGANISATION } from '@/constants';
import { TypeOfOgranisation } from '@/features/VendorCreation/types';

// Assuming you have defined the columns like this:-
export const actionLabels: {
  [key in VendorManagementAction]: TableActionDescriptor;
} = {
  [VendorManagementAction.VIEW]: {
    label: 'View',
    color: 'black',
    paramkey: 'companyId',
    isSearchParam: true,
    isId: true,
    queryKey: 'vendorId',
    link: ADMIN_ENDPOINTS.VENDOR_MANAGEMENT.INFO,
  },
  [VendorManagementAction.ACTIVE]: {
    label: 'Active',
    color: 'black',
  },
  [VendorManagementAction.INACTIVE]: {
    label: 'Disable',
    color: 'black',
  },
  [RequestManagementAction.NONE]: {
    label: 'NONE',
    color: 'black',
  },
};
export const statusLabels: {
  [key in StatusManagementActionVendor]: TableActionDescriptor;
} = {
  [StatusManagementActionVendor.NONE]: {
    label: '',
    color: 'black',
  },
  [StatusManagementActionVendor.ACTIVE]: {
    label: 'Active',
    color: statusColors.active.color,
    backgroundColor: statusColors.active.backgroundColor,
  },
  [StatusManagementActionVendor.INACTIVE]: {
    label: 'InActive',
    color: statusColors.inActive.color,
    backgroundColor: statusColors.inActive.backgroundColor,
  },
};

export function getVendorTableHeaders(
  businessIndustryOptions: OptionsProps[],
): ReadonlyArray<ColumnDefinition<VendorListingItem>> {
  const VendorListingTableHeaders: ReadonlyArray<
    ColumnDefinition<VendorListingItem>
  > = [
    {
      name: 'logo',
      label: 'Logo',
      width: '10%',
      type: ColumnType.custom,
      isShowTooltip: false,
      render: (item: VendorListingItem): React.ReactNode => {
        return (
          <ImageWithPlaceholder
            src={item?.logo?.publicUrl ? String(item.logo.publicUrl) : BGTILE}
            width={100}
            height={100}
            alt="Picture"
            className="product-image"
          />
        );
      },
    },
    {
      name: 'name',
      label: 'Company Name',
      width: '15%',
      type: ColumnType.text,
      transform: transformType.BOLD,
      sortable: true,
      filterType: TableFilterType.text,
    },
    {
      name: 'email',
      label: 'Email',
      width: '15%',
      type: ColumnType.text,
      transform: transformType.BOLD,
      sortable: true,
      filterType: TableFilterType.text,
    },
    {
      name: 'organizationType',
      label: 'Organization Type',
      width: '15%',
      type: ColumnType.custom,
      filterType: TableFilterType.select,
      options: GetOptionsFromEnum(TypeOfOgranisation, `Select Organisation`),
      render: (item: VendorListingItem): React.ReactNode => {
        return (
          <>
            {
              TYPE_OF_ORGANISATION.find(
                (one) => one.value === item.organizationType,
              )?.label
            }
          </>
        );
      },
    },
    {
      name: 'contactNumber',
      label: 'Phone Number',
      width: '10%',
      type: ColumnType.custom,
      sortable: true,
      filterType: TableFilterType.text,
      render: (item: VendorListingItem): React.ReactNode => {
        return (
          <>
            {item.countryCode ?? '-'}-{item.contactNumber ?? '-'}
          </>
        );
      },
    },
    {
      name: 'businessIndustry',
      label: 'Industry',
      width: '15%',
      type: ColumnType.custom,
      filterType: TableFilterType.select,
      options: [
        {
          label: 'Select Industry',
          value: '',
        },
        ...businessIndustryOptions,
      ],
      render: (item: VendorListingItem): React.ReactNode => {
        const label = businessIndustryOptions?.find(
          (itemNew: OptionsProps) => itemNew?.value === item?.businessIndustry,
        )?.label;
        return <>{label ?? '-'}</>;
      },
    },
    {
      name: 'isActive',
      label: 'Status',
      width: '10%',
      type: ColumnType.custom,
      filterType: TableFilterType.select,
      options: GetOptionsFromEnum(VendorStatusBaseActions, `Select status`),
      render: (item: VendorListingItem): React.ReactNode => {
        const statusAction = getStatusLabel(
          statusLabels,
          item.isActive
            ? StatusManagementActionVendor.ACTIVE
            : StatusManagementActionVendor.INACTIVE,
        );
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
      name: 'id',
      label: 'Actions',
      width: '10%',
      isShowTooltip: false,
      type: ColumnType.custom,
      render: actionsRenderer<VendorListingItem, VendorManagementAction>(
        actionLabels,
      ),
    },
  ];
  return VendorListingTableHeaders;
}
