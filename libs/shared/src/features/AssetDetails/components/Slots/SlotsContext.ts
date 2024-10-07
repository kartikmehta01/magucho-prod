import { ActionStateReader } from '@/components/Table/ActionContext';
import {
  SlotOptionManagementAction,
  SlotOptionResp,
} from '@/features/AssetDetails/types';

export class SlotTableContext implements ActionStateReader<SlotOptionResp> {
  public isEnabled(
    actionType: SlotOptionManagementAction,
    slot: SlotOptionResp,
  ): boolean {
    switch (actionType) {
      case SlotOptionManagementAction.DELETE:
        return slot.isDefault || slot.isAllDay ? false : true;
      case SlotOptionManagementAction.UPDATE:
        return true;
      case SlotOptionManagementAction.NONE:
        return false;
      default:
        return true;
    }
  }
}
