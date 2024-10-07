import { ColumnDefinition, ColumnType, TableFilterType } from '@/types';
import {
  HeroSectionItem,
  HeroSectionManagementAction,
  HeroSectionStatusBaseActions,
} from '../../../types';
import {
  TableActionDescriptor,
  actionsRenderer,
} from '@/components/Table/ActionRenderers';

import { transformType } from '@/types';
import { ADMIN_ENDPOINTS } from 'constants/endpoints';
import { GetOptionsFromEnum } from 'lib/helper/functional';

// Assuming you have defined the columns like this:-
export const actionLabels: {
  [key in HeroSectionManagementAction]: TableActionDescriptor;
} = {
  [HeroSectionManagementAction.EDIT]: {
    label: 'EDIT',
    color: 'black',
    link: ADMIN_ENDPOINTS.HERO_SECTION.CREATE,
    idKey: 'id',
    isSearchParam: true,
    paramkey: 'id',
  },
  [HeroSectionManagementAction.DELETE]: {
    label: 'DELETE',
    color: 'black',
  },
  [HeroSectionManagementAction.NONE]: {
    label: 'NONE',
    color: 'black',
    isDisabled: true,
  },
  [HeroSectionManagementAction.CREATE]: {
    label: 'NONE',
    color: 'black',
    isDisabled: true,
  },
};

export const HeroSectionHeaders: ReadonlyArray<
  ColumnDefinition<HeroSectionItem>
> = [
  {
    name: 'title',
    label: 'Title',
    width: '15%',
    type: ColumnType.text,
    sortable: true,
    transform: transformType.BOLD,
    filterType: TableFilterType.text,
  },
  {
    name: 'buttonText',
    label: 'Button Text',
    width: '15%',
    type: ColumnType.text,
    sortable: true,
    filterType: TableFilterType.text,
  },
  {
    name: 'shortDescription',
    label: 'Short Description',
    width: '20%',
    sortable: true,
    type: ColumnType.text,
    filterType: TableFilterType.text,
  },
  {
    name: 'isActive',
    label: 'Is Active',
    width: '15%',
    sortable: true,
    filterType: TableFilterType.select,
    options: GetOptionsFromEnum(HeroSectionStatusBaseActions, `Select status`),
    type: ColumnType.custom,
    render: (item: HeroSectionItem) => {
      return <>{item.isActive ? 'Yes' : 'No'}</>;
    },
  },
  {
    name: 'id',
    label: 'Actions',
    width: '10%',
    isShowTooltip: false,
    type: ColumnType.custom,
    render: actionsRenderer<HeroSectionItem, HeroSectionManagementAction>(
      actionLabels,
    ),
  },
];
