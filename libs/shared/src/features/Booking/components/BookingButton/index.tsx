import { useAppDispatch, useAppSelector } from '@/hooks';
import { AssestTypes, AssetDetails, ModalName, PriceOptionDto } from '@/types';
import { useEffect, useState } from 'react';
import { setModalName } from '@/segments/modal.Slice';
import AssetDependentBtn from './AssetDependentBtn';
import PriceOptionDropdown from './PriceOptionDropdown';

interface BookingButtonProps {
  typeOfAsset: AssestTypes;
  asset: AssetDetails;
  isMobileView: boolean;
  onClick?: () => void;
  productSlugExist: () => boolean;
  setRefetchSlots?: () => void;
}

export interface PriceCount {
  price: number;
  noOfPrice: number;
  name?: string;
}

export default function BookingButton({
  typeOfAsset,
  asset,
  onClick,
  productSlugExist,
  setRefetchSlots,
}: BookingButtonProps) {
  const [optionSelected, setOptionSelected] = useState<PriceOptionDto>();
  const { selectedSlot, slotPriceOptionSelected } = useAppSelector(
    (state) => state.bookingSlice,
  );

  const { isLoggedIn } = useAppSelector((state) => state.loggedInUser);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (asset.priceOptions) {
      const defaultOption = asset.priceOptions.find((item) => item.isDefault);
      if (defaultOption) {
        setOptionSelected(defaultOption);
      } else if (asset.priceOptions.length) {
        setOptionSelected(asset.priceOptions[0]);
      }
    }
  }, [asset.priceOptions]);

  const checkAvailability = () => {
    if (!isLoggedIn) {
      dispatch && dispatch(setModalName(ModalName.SIGNIN_MODAL));
    } else {
      onClick && onClick();
    }
  };

  const isAvailable = () => {
    if (
      slotPriceOptionSelected &&
      selectedSlot &&
      selectedSlot.id &&
      slotPriceOptionSelected.priceOption &&
      slotPriceOptionSelected.priceOption.length > 0
    ) {
      if (selectedSlot.id === slotPriceOptionSelected.forSlotId) {
        let count = 0;
        slotPriceOptionSelected.priceOption.map((item) => {
          count += item.quantity;
        });
        if (
          selectedSlot?.id &&
          count > selectedSlot.quantity - selectedSlot?.bookedQuantity
        ) {
          return false;
        }
        return true;
      }
    }
    return false;
  };
  return (
    <>
      <AssetDependentBtn
        typeOfAsset={typeOfAsset}
        checkAvailability={checkAvailability}
        productSlugExist={productSlugExist}
        isAvailable={isAvailable}
        setRefetchSlots={setRefetchSlots}
      />
      <PriceOptionDropdown
        priceOptions={asset.priceOptions}
        typeOfAsset={typeOfAsset}
        optionSelected={optionSelected}
        setOptionSelected={setOptionSelected}
      />
    </>
  );
}
