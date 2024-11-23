import {
  AssetActionsLabels,
  AssetStatusLabels,
  VENDOR_ENDPOINTS,
} from '@/constants';
import {
  ColumnDefinition,
  ColumnType,
  StatusManagementAction,
  TableFilterType,
  transformType,
} from '@/types';
import { GetOptionsFromEnum, getStatusLabel } from 'lib/helper/functional';
import { ProductListingItem, ProductManagementAction } from '../../types';
import {
  TableActionDescriptor,
  actionsRenderer,
} from '@/components/Table/ActionRenderers';

import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { TableStatusText } from '@/components/Table/TableStatusText';
import { generateLabel } from '@/features/Booking/constant/static';
import Link from 'next/link';

// Assuming you have defined the columns like this:
export const actionLabels: {
  [key in ProductManagementAction]: TableActionDescriptor;
} = {
  [ProductManagementAction.DETAILS]: {
    label: 'View Details',
    color: 'black',
    isParamLink: true,
    link: VENDOR_ENDPOINTS.ASSET_MANAGMENT.PRODUCT.HOME,
  },
  [ProductManagementAction.EDIT]: {
    label: 'Edit',
    color: 'black',
    paramkey: 'assetId',
    link: VENDOR_ENDPOINTS.ASSET_MANAGMENT.EDIT.PRODUCT,
  },
  ...AssetActionsLabels,
};

export const ProductTableHeaders: ReadonlyArray<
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
    width: '25%',
    type: ColumnType.custom,
    sortable: true,
    filterType: TableFilterType.text,
    render: (item: ProductListingItem): React.ReactNode => {
      return (
        <Link href={`${VENDOR_ENDPOINTS.ASSET_MANAGMENT.PRODUCT.HOME}/${item?.slug}`}>
          {item?.name}
        </Link>
      );
    },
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
    width: '20%',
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
    render: actionsRenderer<ProductListingItem, ProductManagementAction>(
      actionLabels,
    ),
  },
];
