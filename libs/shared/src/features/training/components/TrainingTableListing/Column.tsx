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
import {
  TableActionDescriptor,
  actionsRenderer,
} from '@/components/Table/ActionRenderers';
import { TrainingListingItem, TrainingManagementAction } from '../../types';

import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import Link from 'next/link';
import { OptionsProps } from '@/elements/Select';
import { TableStatusText } from '@/components/Table/TableStatusText';
import { generateLabel } from '@/features/Booking/constant/static';

// Assuming you have defined the columns like this:
export const actionLabels: {
  [key in TrainingManagementAction]: TableActionDescriptor;
} = {
  [TrainingManagementAction.DETAILS]: {
    label: 'View Details',
    color: 'black',
    isParamLink: true,
    link: VENDOR_ENDPOINTS.ASSET_MANAGMENT.TRAINING.HOME,
  },
  [TrainingManagementAction.EDIT]: {
    label: 'Edit',
    color: 'black',
    paramkey: 'assetId',
    link: VENDOR_ENDPOINTS.ASSET_MANAGMENT.EDIT.TRAINING,
  },
  [TrainingManagementAction.VIEW_REMARKS]: {
    label: 'View Remarks',
    color: 'black',
  },
  ...AssetActionsLabels,
};

export const trainingTableHeaders = (
  categoryOptions: OptionsProps[],
): ReadonlyArray<ColumnDefinition<TrainingListingItem>> => [
  {
    name: 'primaryImagePublicUrl',
    label: '',
    width: '10%',
    isShowTooltip: false,
    type: ColumnType.custom,
    render: (item: TrainingListingItem): React.ReactNode => {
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
    render: (item: TrainingListingItem): React.ReactNode => {
      return (
        <Link
          href={`${VENDOR_ENDPOINTS.ASSET_MANAGMENT.TRAINING.HOME}/${item?.slug}`}
        >
          {item?.name}
        </Link>
      );
    },
  },
  {
    name: 'categoryId',
    label: 'Category',
    width: '15%',
    isShowTooltip: false,
    type: ColumnType.custom,
    filterType: TableFilterType.select,
    options: categoryOptions && [
      { label: 'Select the Category', value: '' },
      ...categoryOptions,
    ],
    render: (item: TrainingListingItem) => {
      return <>{item?.categoryName?.toUpperCase()}</>;
    },
  },
  {
    name: 'endDate',
    label: 'Scheduled Till',
    width: '20%',
    type: ColumnType.custom,
    isShowTooltip: false,
    sortable: false,
    render: (item: TrainingListingItem): React.ReactNode => {
      return <>{item.endDate ? generateLabel(item.endDate) : '-'}</>;
    },
  },
  {
    name: 'status',
    label: 'Status',
    width: '20%',
    type: ColumnType.custom,
    filterType: TableFilterType.select,
    options: GetOptionsFromEnum(StatusManagementAction, `Select status`),
    render: (item: TrainingListingItem): React.ReactNode => {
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
    render: actionsRenderer<TrainingListingItem, TrainingManagementAction>(
      actionLabels,
    ),
  },
];
