'use client';

import {
  DaySchedulePathUrl,
  DaySlotOptionResp,
  SlotDayStatus,
} from '@/features/AssetDetails/types';
import { TimeSlotValidator, isSlotExpired } from '../../constant/static';
import {
  setBookingPriceDetails,
  setSelectedSlot,
} from '@/segments/booking.slice';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { useCallback, useEffect, useState } from 'react';

import { AssestTypes } from '@/types';
import SlotItem from './SlotItem';
import { setPageLoader } from '@/segments/loading.Slice';
import { useGetDaySlotOptionMutation } from '@/service/assetScheduleApi';

type BookingSlotSelectionProp = {
  typeOfAsset: AssestTypes;
  refetchSlots?: boolean;
  setRefetchSlots?: (val?: boolean) => void;
};

export default function BookingSlotSelection({
  typeOfAsset,
  refetchSlots,
  setRefetchSlots,
}: BookingSlotSelectionProp) {
  const [getDaySlotOption, response] = useGetDaySlotOptionMutation();
  const { slotScheduling, selectedSlot } = useAppSelector(
    (state) => state.bookingSlice,
  );
  const [listOfElements, setListOfElements] = useState<
    DaySlotOptionResp[] | undefined
  >();
  const dispatch = useAppDispatch();
  const [priceUrl, setPriceUrl] = useState('');
  const [schduleId, setScheduleId] = useState('');
  const [showEmpty, setShowEmpty] = useState<boolean>(false);

  useEffect(() => {
    if (priceUrl) {
      getDaySlotOption({
        url: priceUrl,
      });
    }
  }, [priceUrl]);
  useEffect(() => {
    if (refetchSlots) {
      let slotUrlTemplate = DaySchedulePathUrl[typeOfAsset];
      if (slotScheduling && slotScheduling.id) {
        slotUrlTemplate = slotUrlTemplate.replace('{id}', slotScheduling.id);
        getDaySlotOption({
          url: slotUrlTemplate,
        });
      }
    }
  }, [refetchSlots, slotScheduling]);
  useEffect(() => {
    let slotUrlTemplate = DaySchedulePathUrl[typeOfAsset];
    if (slotScheduling && slotScheduling.id) {
      slotUrlTemplate = slotUrlTemplate.replace('{id}', slotScheduling.id);
      setPriceUrl(slotUrlTemplate);
    }
  }, [slotScheduling?.id]);

  useEffect(() => {
    if (!slotScheduling) {
      setListOfElements([]);
      setPriceUrl('');
    }
  }, [slotScheduling]);

  const isArrayExist = (d_list: DaySlotOptionResp[]) => {
    if (d_list.length > 0) {
      setShowEmpty(false);
    } else {
      setShowEmpty(true);
      dispatch(setSelectedSlot(undefined));
    }
  };

  const slotsExists = (respSlots: DaySlotOptionResp[]) => {
    let realValExist = false;
    const list: DaySlotOptionResp[] = respSlots.filter((item) => {
      if (!item?.isAllDay && isSlotExpired(item.startTime, slotScheduling)) {
        return false;
      }
      if (
        item.quantity - item.bookedQuantity > 0 &&
        item.status === SlotDayStatus.AVAILABLE
      ) {
        realValExist = true;
      }
      return true;
    });
    if (!realValExist) {
      selectedSlot && dispatch(setSelectedSlot(undefined));
    }
    setListOfElements(list ?? []);
    isArrayExist(list);
  };
  const handleNewData = useCallback(
    (listOfElements?: DaySlotOptionResp[]) => {
      if (selectedSlot?.id) {
        listOfElements?.find((item) => {
          if (selectedSlot?.id === item?.id) {
            dispatch(setSelectedSlot(item));
            return true;
          }
        });
      } else if (
        !selectedSlot?.id &&
        listOfElements &&
        listOfElements?.length
      ) {
        dispatch(setSelectedSlot(listOfElements[0]));
      }
      setRefetchSlots && setRefetchSlots(false);
    },
    [selectedSlot, dispatch, setSelectedSlot],
  );
  useEffect(() => {
    if (response.isError) {
      if ('data' in response.error) {
        // showToast(response.error.data.message, 'error');
        console.error('checkout', response.error.data.message);
        return;
      }
    }
    if (response.isSuccess) {
      if ('data' in response.data && response.data.data) {
        setScheduleId(response.data.data.id);
        if (response.data.data?.scheduledSlots) {
          slotsExists(response.data.data?.scheduledSlots);
          if (refetchSlots) {
            handleNewData(response.data.data?.scheduledSlots);
          }
        } else {
          setShowEmpty(true);
        }
        dispatch(setPageLoader(false));
        setPriceUrl('');
      } else {
        slotsExists([]);
      }
    }
  }, [response]);

  const selectDefaultSlot = useCallback(
    (listOfElements?: DaySlotOptionResp[]) => {
      const exist = listOfElements?.find((item) => {
        if (item.status === SlotDayStatus.AVAILABLE && item.isAllDay) {
          dispatch(setSelectedSlot(item));
          return true;
        }
        if (
          item.status === SlotDayStatus.AVAILABLE &&
          !TimeSlotValidator(
            item.startTime,
            slotScheduling,
            item.quantity - item.bookedQuantity,
          )
        ) {
          dispatch(setSelectedSlot(item));
          return true;
        }
      });
      if (!exist) {
        dispatch(setBookingPriceDetails(undefined));
        handleNewData(listOfElements);
      }
    },
    [listOfElements, selectedSlot],
  );

  const scheduleChanges = useCallback(
    (listOfElements?: DaySlotOptionResp[]) => {
      const isSet =
        listOfElements &&
        listOfElements.find((item) => {
          if (
            item.isDefault &&
            item.status === SlotDayStatus.AVAILABLE &&
            !TimeSlotValidator(
              item.startTime,
              slotScheduling,
              item.quantity - item.bookedQuantity,
            )
          ) {
            dispatch(setSelectedSlot(item));
            return true;
          }
        });
      if (!isSet && listOfElements && listOfElements.length > 0) {
        selectDefaultSlot(listOfElements);
      }
    },
    [listOfElements],
  );

  useEffect(() => {
    const exist =
      listOfElements &&
      listOfElements.find((item) => {
        if (item.id === selectedSlot?.id) {
          return true;
        }
      });
    if (!exist || !selectedSlot) {
      scheduleChanges(listOfElements);
    }
  }, [slotScheduling, listOfElements, dispatch]);
  return (
    <div className="slot-item-outer">
      {listOfElements && listOfElements.length > 0
        ? listOfElements.map(
            (item) =>
              !item.isAllDay && (
                <SlotItem scheduleId={schduleId} slot={item} key={item.id} />
              ),
          )
        : showEmpty && <p>No slots available for selected date! </p>}
      {!showEmpty && selectedSlot?.quantity === selectedSlot?.bookedQuantity ? (
        <p>No slots available for the selected time!</p>
      ) : null}
    </div>
  );
}
