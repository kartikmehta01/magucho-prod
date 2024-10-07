import { useEffect } from 'react';
import { PriceCount } from '..';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { setBookingPriceDetails } from '@/segments/booking.slice';
import { SlotPriceOptionArray } from '@/features/Booking/types';
import { arePriceCountsEqual } from '@/features/Booking/constant/static';

export default function PriceBreakDownBlock({
  children,
  setTotalPrice,
  isAvailable,
}: {
  children: React.ReactNode;
  setTotalPrice: React.Dispatch<React.SetStateAction<PriceCount[] | undefined>>;
  isAvailable: () => boolean;
}) {
  const { selectedSlot, slotPriceOptionSelected, assetInfo, priceDetails } =
    useAppSelector((state) => state.bookingSlice);

  const { isLoggedIn } = useAppSelector((state) => state.loggedInUser);
  const dispatch = useAppDispatch();
  useEffect(() => {
    if (selectedSlot && slotPriceOptionSelected && assetInfo) {
      if (isAvailable()) {
        const priceCountDetail: PriceCount[] =
          slotPriceOptionSelected.priceOption.map(
            (item: SlotPriceOptionArray) => ({
              price: item.price,
              noOfPrice: item.quantity,
              name: item.name,
            }),
          );
        if (arePriceCountsEqual(priceCountDetail, priceDetails)) {
          return;
        } else {
          setTotalPrice(priceCountDetail);
          dispatch(setBookingPriceDetails(priceCountDetail));
        }
      }
    }
  }, [isLoggedIn, selectedSlot, slotPriceOptionSelected, assetInfo]);
  return children;
}
