import {
  DaySlotOptionResp,
  SlotDayStatus,
} from '@/features/AssetDetails/types';
import { TimeSlotValidator } from '@/features/Booking/constant/static';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { setSelectedSlot } from '@/segments/booking.slice';
import moment from 'moment';
import { useEffect, useState } from 'react';

type SlotItemProp = {
  scheduleId: string;
  slot: DaySlotOptionResp;
};

export default function SlotItem({ scheduleId, slot }: SlotItemProp) {
  const { selectedSlot, slotScheduling } = useAppSelector(
    (state) => state.bookingSlice,
  );
  const unavailableSlot = TimeSlotValidator(
    slot.startTime,
    slotScheduling,
    slot.quantity - slot.bookedQuantity,
  );
  const [formatedDate, setFormatedDate] = useState<string>('');
  const dispatch = useAppDispatch();
  useEffect(() => {
    if (
      !selectedSlot &&
      slotScheduling &&
      slot.isDefault &&
      slotScheduling.id &&
      !unavailableSlot
    ) {
      dispatch(setSelectedSlot(slot));
    }
  }, [selectedSlot, slot, slotScheduling]);

  useEffect(() => {
    if (slot.startTime) {
      const tempTime = moment(slot.startTime, 'HH:mm:ss').format('hh:mm A');
      setFormatedDate(tempTime);
    }
  }, [slot]);

  const onSlotClick = () => {
    if (selectedSlot && slot.id === selectedSlot.id) {
      dispatch(setSelectedSlot(undefined));
      return;
    }
    if (slot.status === SlotDayStatus.AVAILABLE) {
      dispatch(setSelectedSlot(slot));
    }
  };
  return (
    <div
      className={`slot-selection-item ${
        slot.status !== SlotDayStatus.AVAILABLE
          ? 'unavailable-slot'
          : slot.id === selectedSlot?.id
            ? 'slot-selected'
            : ''
      }`}
      onClick={onSlotClick}
    >
      {formatedDate}
    </div>
  );
}
