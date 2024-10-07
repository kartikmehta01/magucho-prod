import { ActionStateReader } from '@/components/Table/ActionContext';
import {
  BookingRefundActions,
  RefundRequestHistory,
  RefundRequestStatus,
} from '@/features/Booking/types';

// This kind of component will belongs to its own table
export class RefundRequestListActionsContext
  implements ActionStateReader<RefundRequestHistory>
{
  public isEnabled(
    actionType: BookingRefundActions,
    booking: RefundRequestHistory,
  ): boolean {
    switch (actionType) {
      case BookingRefundActions.ISSUE_CLOSED_WITH_REFUND:
      case BookingRefundActions.ISSUE_CLOSED:
        return booking.status === RefundRequestStatus.ISSUE_RAISED;
      case BookingRefundActions.NONE:
        return false;
      case BookingRefundActions.DISPUTE_CLOSED:
        return false;
      case BookingRefundActions.DISPUTE_CLOSED_WITH_REFUND:
        return false;
      default:
        return true;
    }
  }
}
