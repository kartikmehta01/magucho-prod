import { ActionStateReader } from '@/components/Table/ActionContext';
import {
  BookingRefundActions,
  RefundRequestHistory,
  RefundRequestStatus,
} from '@/features/Booking/types';

// This kind of component will belongs to its own table
export class RefundRequestListActionsContextAdmin
  implements ActionStateReader<RefundRequestHistory>
{
  public isEnabled(
    actionType: BookingRefundActions,
    refund: RefundRequestHistory,
  ): boolean {
    switch (actionType) {
      case BookingRefundActions.NONE:
        return false;
      case BookingRefundActions.VIEW:
        return true;
      case BookingRefundActions.DISPUTE_CLOSED:
      case BookingRefundActions.DISPUTE_CLOSED_WITH_REFUND:
        return refund.status === RefundRequestStatus.DISPUTE_RAISED;
      default:
        return false;
    }
  }
}
