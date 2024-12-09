import { ActionStateReader } from '@/components/Table/ActionContext';
import { BookedAssetResp, BookingActions, BookingStatus } from '../types';

// This kind of component will belongs to its own table
export class BookingListActionsContextAdmin
  implements ActionStateReader<BookedAssetResp>
{
  public isEnabled(
    actionType: BookingActions,
    booking: BookedAssetResp,
  ): boolean {
    switch (actionType) {
      case BookingActions.STARTED:
      case BookingActions.COMPLETED:
      case BookingActions.CANCELLED:
      case BookingActions.GENERATE_CERTIFICATE:
        return false;
      case BookingActions.MARK_AS_COMPLETED:
        return true; //isProductExperience(booking);
      case BookingActions.ASSIGN_MENTOR:
        return booking.status === BookingStatus.PENDING;
      case BookingActions.NONE:
        return false;
      default:
        return true;
    }
  }
}
