'use client';

import { useAppDispatch, useAppSelector } from '@/hooks';
import { useCallback, useEffect, useState } from 'react';

import { Button } from '@/React-Bootstrap';
import { DayPriceOptionResp } from '@/features/AssetDetails/types';
import Icon from '@/components/Icon';
import { SlotPriceOptionArray } from '../../types';
import { setSlotPriceOptionSelected } from '@/segments/booking.slice';
import { sumByKey, updateArrayWithObject } from '../../constant/static';

export default function SlotPriceOptionQuantity({
  priceOption,
  isSlotFilled,
  setExternalError,
  externalError,
}: {
  priceOption: DayPriceOptionResp;
  isSlotFilled: boolean;
  setExternalError: React.Dispatch<React.SetStateAction<string>>;
  externalError: string;
}) {
  const { slotPriceOptionSelected, selectedSlot } = useAppSelector(
    (state) => state.bookingSlice,
  );
  const [quantity, setQuantity] = useState<number>(0);
  const dispatch = useAppDispatch();

  const isPriceOptionMatched = useCallback(
    (
      selected: SlotPriceOptionArray,
      optionSlotId: string,
      slotId: string,
    ): boolean => {
      if (optionSlotId !== slotId) {
        return false;
      }
      if (priceOption.id && selected && priceOption.id === selected.id) {
        return true;
      }
      if (priceOption.priceOptionId === selected.priceOptionId) {
        return true;
      }
      return false;
    },
    [priceOption, slotPriceOptionSelected, selectedSlot],
  );

  const handleIncrementCounter = useCallback(() => {
    if (isSlotFilled) {
      !externalError &&
        selectedSlot &&
        setExternalError(
          `${
            selectedSlot.quantity - selectedSlot.bookedQuantity
          } Slot(s) Available`,
        );
      return;
    }
    if (selectedSlot && selectedSlot.id) {
      if (slotPriceOptionSelected?.forSlotId !== selectedSlot?.id) {
        dispatch(setSlotPriceOptionSelected(undefined));
      }
      let option: SlotPriceOptionArray = {
        priceOptionId: priceOption.priceOptionId,
        price: priceOption.price,
        name: priceOption.name,
        quantity: quantity + 1,
      };
      if (priceOption && priceOption.id) {
        option = {
          ...option,
          id: priceOption.id,
        };
      }
      if (priceOption && 'isEnable' in priceOption) {
        option = {
          ...option,
          isEnable: priceOption.isEnable,
        };
      }
      const newArray = updateArrayWithObject(
        option,
        slotPriceOptionSelected?.priceOption,
      );
      if (newArray.length === 0) {
        dispatch(setSlotPriceOptionSelected(undefined));
        setQuantity(0);
        return;
      }
      const totalQuantity = sumByKey(newArray, 'quantity');
      // if (externalError) {
      //   setExternalError('');
      //   return;
      // }
      // externalError && setExternalError('');
      if (
        selectedSlot.quantity - selectedSlot.bookedQuantity <=
        totalQuantity - 1
      ) {
        setExternalError(
          `${
            selectedSlot.quantity - selectedSlot.bookedQuantity
          } Slot(s) Available`,
        );
        return;
      }
      externalError && setExternalError('');
      const newOption = {
        forSlotId: selectedSlot?.id,
        priceOption: newArray,
      };
      dispatch(setSlotPriceOptionSelected(newOption));
      setQuantity((prev) => prev + 1);
    }
  }, [
    selectedSlot,
    setSlotPriceOptionSelected,
    quantity,
    slotPriceOptionSelected,
    priceOption,
    isSlotFilled,
    updateArrayWithObject,
    dispatch,
  ]);

  const handleDecrementCounter = useCallback(() => {
    if (quantity <= 0) {
      return;
    }
    if (selectedSlot && selectedSlot.id) {
      if (slotPriceOptionSelected?.forSlotId !== selectedSlot?.id) {
        dispatch(setSlotPriceOptionSelected(undefined));
      }
      let option: SlotPriceOptionArray = {
        priceOptionId: priceOption.priceOptionId,
        price: priceOption.price,
        name: priceOption.name,
        quantity: quantity - 1,
      };
      if (priceOption && priceOption.id) {
        option = {
          ...option,
          id: priceOption.id,
        };
      }
      if (priceOption && 'isEnable' in priceOption) {
        option = {
          ...option,
          isEnable: priceOption.isEnable,
        };
      }
      const newArray = updateArrayWithObject(
        option,
        slotPriceOptionSelected?.priceOption,
      );
      const totalQuantity = sumByKey(newArray, 'quantity');
      if (newArray.length === 0) {
        dispatch(setSlotPriceOptionSelected(undefined));
        selectedSlot.quantity - selectedSlot.bookedQuantity >= totalQuantity &&
          setExternalError('');
        setQuantity(0);
        return;
      }
      if (
        selectedSlot.quantity - selectedSlot.bookedQuantity >=
        totalQuantity
      ) {
        setExternalError('');
      }
      const newOption = {
        forSlotId: selectedSlot?.id,
        priceOption: newArray,
      };
      dispatch(setSlotPriceOptionSelected(newOption));
      setQuantity((prev) => prev - 1);
    }
  }, [
    quantity,
    selectedSlot,
    slotPriceOptionSelected?.forSlotId,
    slotPriceOptionSelected?.priceOption,
    priceOption,
    dispatch,
  ]);

  useEffect(() => {
    if (
      slotPriceOptionSelected &&
      selectedSlot &&
      selectedSlot.id &&
      slotPriceOptionSelected.priceOption &&
      slotPriceOptionSelected.priceOption.length > 0
    ) {
      if (selectedSlot.id !== slotPriceOptionSelected.forSlotId) {
        return;
      }
      slotPriceOptionSelected.priceOption.map((item) => {
        if (
          isPriceOptionMatched(
            item,
            slotPriceOptionSelected.forSlotId,
            selectedSlot.id,
          )
        ) {
          setQuantity(item.quantity);
        }
      });
    }
  }, [slotPriceOptionSelected, selectedSlot, isPriceOptionMatched, dispatch]);

  return (
    <div className="btn-group counter-container">
      <Button
        variant="outline-primary"
        className="btn-sm"
        onClick={handleDecrementCounter}
      >
        <span className="material-symbols-outlined">
          <Icon name="remove" height={20} width={20} />
        </span>
      </Button>
      <p>{quantity}</p>
      <Button
        variant="outline-primary"
        className="btn-sm"
        onClick={handleIncrementCounter}
      >
        <span className="material-symbols-outlined">
          <Icon name="add" height={20} width={20} />
        </span>
      </Button>
    </div>
  );
}
