import { ColumnDefinition, ColumnType, TableFilterType } from '@/types';
import {
  TableActionDescriptor,
  actionsRenderer,
} from '@/components/Table/ActionRenderers';
import { ActionStateContext, ActionStateReader } from '@/components/Table/ActionContext';

import { CategoryItemWithId } from '@/types';
import { CategoryManagementAction } from '../../../types';
import { transformType } from '@/types';
import { Button } from '@/React-Bootstrap';
import { Form } from '@/React-Bootstrap';
import { useState } from 'react';

export class CategoryTableContext implements ActionStateReader<CategoryItemWithId> {
  public isEnabled(
    actionType: CategoryManagementAction,
    item: CategoryItemWithId,
  ): boolean {
    const isEnabled = item.enabled ?? item.isEnabled ?? false;
    switch (actionType) {
      case CategoryManagementAction.EDIT:
      case CategoryManagementAction.DELETE:
        return true;
      case CategoryManagementAction.ENABLE:
        return !isEnabled;
      case CategoryManagementAction.DISABLE:
        return isEnabled;
      case CategoryManagementAction.NONE:
      case CategoryManagementAction.ADD:
        return false;
      default:
        return false;
    }
  }
}

// Assuming you have defined the columns like this:-
export const actionLabels: {
  [key in CategoryManagementAction]: TableActionDescriptor;
} = {
  [CategoryManagementAction.EDIT]: {
    label: 'EDIT',
    color: 'black',
  },
  [CategoryManagementAction.DELETE]: {
    label: 'DELETE',
    color: 'black',
  },
  [CategoryManagementAction.ENABLE]: {
    label: 'ENABLE',
    color: 'black',
  },
  [CategoryManagementAction.DISABLE]: {
    label: 'DISABLE',
    color: 'black',
  },
  [CategoryManagementAction.NONE]: {
    label: 'NONE',
    color: 'black',
    isDisabled: true,
  },
  [CategoryManagementAction.ADD]: {
    label: 'NONE',
    color: 'black',
    isDisabled: true,
  },
};

const StatusButton = ({ 
  isEnabled, 
  onStatusChange,
  request 
}: { 
  isEnabled?: boolean;
  onStatusChange: (action: CategoryManagementAction, request: CategoryItemWithId) => void;
  request: CategoryItemWithId;
}) => {
  return (
    <Button
      className={`btn d-flex align-items-center justify-content-center ${
        isEnabled ? 'btn-warning' : 'btn-primary'
      }`}
      style={{
        minWidth: '80px',
        height: '40px',
        borderRadius: '999px',
        padding: '0 12px',
        fontSize: '0.75rem',
      }}
      onClick={() => onStatusChange(
        isEnabled ? CategoryManagementAction.DISABLE : CategoryManagementAction.ENABLE,
        request
      )}
    >
      {isEnabled ? 'Enabled' : 'Disabled'}
    </Button>
  );
};

const StatusFilter = ({ onFilterChange }: { onFilterChange: (value: string) => void }) => {
  const [enabled, setEnabled] = useState(true);
  const [disabled, setDisabled] = useState(true);

  const handleEnabledChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEnabled(e.target.checked);
    onFilterChange(JSON.stringify({ enabled: e.target.checked, disabled }));
  };

  const handleDisabledChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDisabled(e.target.checked);
    onFilterChange(JSON.stringify({ enabled, disabled: e.target.checked }));
  };

  return (
    <div className="d-flex flex-column gap-2 p-2">
      <Form.Check
        type="checkbox"
        label="Enabled"
        checked={enabled}
        onChange={handleEnabledChange}
      />
      <Form.Check
        type="checkbox"
        label="Disabled"
        checked={disabled}
        onChange={handleDisabledChange}
      />
    </div>
  );
};

export const CategoryTableHeaders: ReadonlyArray<
  ColumnDefinition<CategoryItemWithId>
> = [
  {
    name: 'name',
    label: 'Name',
    width: '15%',
    type: ColumnType.text,
    transform: transformType.BOLD,
    sortable: true,
    filterType: TableFilterType.text,
  },
  {
    name: 'shortDescription',
    label: 'Short Description',
    width: '25%',
    type: ColumnType.text,
    filterType: TableFilterType.text,
  },
  {
    name: 'description',
    label: 'Description',
    width: '30%',
    type: ColumnType.text,
    filterType: TableFilterType.text,
  },
  {
    name: 'displayPriority',
    label: 'Display Priority',
    width: '10%',
    type: ColumnType.numeric,
    sortable: true,
    precision: 0,
  },
  {
    name: 'id',
    label: 'Actions',
    width: '10%',
    isShowTooltip: false,
    type: ColumnType.custom,
    render: (row: CategoryItemWithId) => {
      const renderer = actionsRenderer<CategoryItemWithId, CategoryManagementAction>(actionLabels);
      return renderer(row);
    },
  },
];
