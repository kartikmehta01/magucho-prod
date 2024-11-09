import { ActionStateReader } from '@/components/Table/ActionContext';
import { InventoryItem, InventoryManagementAction } from '../../types';

export class InventoryTableContext implements ActionStateReader<InventoryItem> {
  getActions() {
    return [
      {
        label: 'Edit',
        value: InventoryManagementAction.UPDATE,
      },
      {
        label: 'Delete',
        value: InventoryManagementAction.DELETE,
      },
    ];
  }

  public isEnabled(
    actionType: InventoryManagementAction,
    item: InventoryItem,
  ): boolean {
    switch (actionType) {
      case InventoryManagementAction.DELETE:
        return true;
      case InventoryManagementAction.UPDATE:
        return true;
      case InventoryManagementAction.NONE:
        return false;
      default:
        return true;
    }
  }
}
