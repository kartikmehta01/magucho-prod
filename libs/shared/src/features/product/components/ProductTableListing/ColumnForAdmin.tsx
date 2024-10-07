import { AdminAssetActions, ProductListingItem } from '../../types';
import { AssetStatusLabels, VENDOR_ENDPOINTS } from '@/constants';
import {
  ColumnDefinition,
  ColumnType,
  StatusManagementAction,
  TableFilterType,
  transformType,
} from '@/types';
import { GetOptionsFromEnum, getStatusLabel } from 'lib/helper/functional';
import {
  TableActionDescriptor,
  actionsRenderer,
} from '@/components/Table/ActionRenderers';

import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { TableStatusText } from '@/components/Table/TableStatusText';
import { generateLabel } from '@/features/Booking/constant/static';

// Assuming you have defined the columns like this:

export const actionLabels: {
  [key in AdminAssetActions]: TableActionDescriptor;
} = {
  [AdminAssetActions.DRAFT]: {
    label: 'Draft',
    color: 'black',
  },
  [AdminAssetActions.DELETE]: {
    label: 'DELETE',
    color: 'black',
  },
  [AdminAssetActions.PUBLISHED]: {
    label: 'Publish',
    color: 'black',
  },
  [AdminAssetActions.UNLISTED]: {
    label: 'Unlist',
    color: 'black',
  },
  [AdminAssetActions.APPROVED]: {
    label: 'Approve',
    color: 'black',
  },
  [AdminAssetActions.EDIT]: {
    label: 'EDIT',
    color: 'black',
    backgroundColor: 'red',
    paramkey: 'assetId',
    link: VENDOR_ENDPOINTS.ASSET_MANAGMENT.EDIT.PRODUCT,
  },
  [AdminAssetActions.NONE]: {
    label: 'NONE',
    color: 'black',
  },
  [AdminAssetActions.PENDING]: {
    label: 'Pending',
    color: 'black',
  },
  [AdminAssetActions.DETAILS]: {
    label: 'View Details',
    color: 'black',
    backgroundColor: 'red',
    isParamLink: true,
    link: VENDOR_ENDPOINTS.ASSET_MANAGMENT.PRODUCT.HOME,
  },
  [AdminAssetActions.REVIEW_REQUESTED]: {
    label: 'Request For Change',
    color: 'black',
  },
  [AdminAssetActions.VIEW_REMARKS]: {
    label: 'View Remarks',
    color: 'black',
  },
};

export const ProductTableHeadersAdmin: ReadonlyArray<
  ColumnDefinition<ProductListingItem>
> = [
  {
    name: 'primaryImagePublicUrl',
    label: 'Image',
    width: '10%',
    type: ColumnType.custom,
    render: (item: ProductListingItem): React.ReactNode => {
      return (
        <ImageWithPlaceholder
          src={item?.primaryImagePublicUrl ?? ''}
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
    label: 'Name',
    width: '15%',
    type: ColumnType.text,
    sortable: true,
    filterType: TableFilterType.text,
    transform: transformType.UPPERCASE,
  },
  {
    name: 'companyName',
    label: 'Company Name',
    width: '15%',
    type: ColumnType.text,
    sortable: true,
    filterType: TableFilterType.text,
    transform: transformType.BOLD,
  },
  {
    name: 'categoryName',
    label: 'Category',
    width: '15%',
    type: ColumnType.text,
    sortable: true,
    filterType: TableFilterType.text,
    transform: transformType.UPPERCASE,
  },
  {
    name: 'endDate',
    label: 'Scheduled Till',
    width: '15%',
    type: ColumnType.custom,
    sortable: false,
    render: (item: ProductListingItem): React.ReactNode => {
      return <>{item?.endDate ? generateLabel(item?.endDate) : '-'}</>;
    },
  },
  {
    name: 'status',
    label: 'Status',
    width: '20%',
    type: ColumnType.custom,
    sortable: true,
    filterType: TableFilterType.select,
    options: GetOptionsFromEnum(StatusManagementAction, `Select status`),
    render: (item: ProductListingItem): React.ReactNode => {
      const statusAction = getStatusLabel(AssetStatusLabels, item.status);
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
    render: actionsRenderer<ProductListingItem, AdminAssetActions>(
      actionLabels,
    ),
  },
];
