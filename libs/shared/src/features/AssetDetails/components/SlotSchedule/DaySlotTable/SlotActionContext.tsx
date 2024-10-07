import {
  DaySlotManagementAction,
  DaySlotOptionResp,
  SlotDayStatus,
} from '@/features/AssetDetails/types';

import { ActionStateReader } from '@/components/Table/ActionContext';

export class SlotActionContext implements ActionStateReader<DaySlotOptionResp> {
  public isEnabled(
    actionType: DaySlotManagementAction,
    daySlotResp: DaySlotOptionResp,
  ): boolean {
    switch (actionType) {
      case DaySlotManagementAction.ENABLE:
        return daySlotResp.status === SlotDayStatus.NOT_AVAILABLE;
      case DaySlotManagementAction.DISABLE:
        return daySlotResp.status === SlotDayStatus.AVAILABLE;
      case DaySlotManagementAction.NONE:
        return false;
      default:
        return true;
    }
  }
}
