import { ActionStateReader } from '@/components/Table/ActionContext';
import { BookedAssetResp, BookingActions, BookingStatus } from '../types';
import { AssestTypes } from '@/types';
import {
  GetUiFormatedDateAsset,
  isBookingStartDateTodayOrAfter,
} from 'lib/helper/functional';

// This kind of component will belongs to its own table
export class BookingListActionsContext
  implements ActionStateReader<BookedAssetResp>
{
  public isEnabled(
    actionType: BookingActions,
    booking: BookedAssetResp,
  ): boolean {
    switch (actionType) {
      case BookingActions.COMPLETED:
        return (
          booking.status === BookingStatus.STARTED ||
          booking.status === BookingStatus.NO_SHOW
        );
      case BookingActions.GENERATE_CERTIFICATE:
        return (
          booking.status === BookingStatus.COMPLETED &&
          booking.assetType === AssestTypes.TRAINING
        );
      case BookingActions.STARTED:
        return (
          isBookingStartDateTodayOrAfter(
            GetUiFormatedDateAsset(booking.schedule.startDate),
          ) && booking.status === BookingStatus.CONFIRMED
        );
      case BookingActions.CANCELLED:
        return booking.status === BookingStatus.CONFIRMED;
      case BookingActions.ASSIGN_MENTOR:
        return booking.status === BookingStatus.PENDING;
      case BookingActions.UPDATE_INVENTORY:
        return booking.status === BookingStatus.PENDING;
      case BookingActions.MARK_AS_COMPLETED:
        return booking.status !== BookingStatus.COMPLETED && booking.status !== BookingStatus.FAILED && booking.status !== BookingStatus.CANCELLED;
      case BookingActions.MARK_AS_NOT_COMPLETED:
        return booking.status !== BookingStatus.COMPLETED && booking.status !== BookingStatus.FAILED && booking.status !== BookingStatus.CANCELLED;
      case BookingActions.NONE:
        return false;
      default:
        return true;
    }
  }
}
