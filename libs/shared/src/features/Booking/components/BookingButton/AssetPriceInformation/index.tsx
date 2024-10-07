import { AssestTypes, AssetDetails, PriceOptionDto } from '@/types';
import { PriceCount } from '..';
import PriceSummaryBlock from '../PriceSummaryBlock';
import { useCallback, useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { setBookingPriceDetails } from '@/segments/booking.slice';
import {
  calculateDateDifference,
  generatePrice,
} from '@/features/Booking/constant/static';
import { ScheduleDays } from '@/features/AssetDetails/types';
import PriceBreakDownBlock from '../PriceBreakDownBlock';
import PriceBreakDown from '../../PrePaymentDetailCard/PriceBreakDown';
// import LoadingSpinner from '@/components/LoadingSpinner';

interface IAssetPriceInformationProps {
  isAvailable: () => boolean;
  typeOfAsset: AssestTypes;
  withHeading: boolean;
  isMobileView: boolean;
  asset: AssetDetails;
  basePrice: number;
  optionSelected?: PriceOptionDto;
  helpText?: boolean;
}

export default function AssetPriceInformation({
  isAvailable,
  typeOfAsset,
  withHeading,
  isMobileView,
  asset,
  basePrice,
  optionSelected,
  helpText = false,
}: IAssetPriceInformationProps) {
  const [totalPrice, setTotalPrice] = useState<PriceCount[]>();
  const [quantity, setQuantity] = useState<number>(0);
  const {
    scheduling,
    currentBooking,
    slotPriceOptionSelected,
    priceDetails,
    assetInfo,
  } = useAppSelector((state) => state.bookingSlice);

  const dispatch = useAppDispatch();

  useEffect(() => {
    const bookingDays =
      currentBooking &&
      calculateDateDifference(
        currentBooking?.startDate,
        currentBooking?.endDate,
      );
    if (currentBooking && bookingDays) {
      getPricesBreakDown(
        bookingDays,
        asset.priceOptions,
        scheduling,
        optionSelected,
        basePrice,
      );
    }
    // if (!currentBooking) {
    //   setTotalPrice(undefined);
    // }
  }, [scheduling, currentBooking, basePrice, optionSelected]);

  const getPricesBreakDown = useCallback(
    (
      bookingDays: number,
      priceOptions: PriceOptionDto[],
      scheduling: ScheduleDays[],
      optionSelected?: PriceOptionDto,
      basePrice?: number,
    ) => {
      if (optionSelected?.name) {
        const prices = generatePrice(
          bookingDays,
          optionSelected?.price,
          priceOptions,
          scheduling,
          optionSelected,
        );
        setTotalPrice(prices);
        dispatch(setBookingPriceDetails(prices));
      } else if (basePrice) {
        const prices = generatePrice(
          bookingDays,
          basePrice,
          priceOptions,
          scheduling,
        );
        setTotalPrice(prices);
        dispatch(setBookingPriceDetails(prices));
      }
    },
    [
      scheduling,
      currentBooking,
      optionSelected,
      basePrice,
      slotPriceOptionSelected,
    ],
  );

  useEffect(() => {
    if (priceDetails && !totalPrice) {
      setTotalPrice(priceDetails);
    }
  }, [priceDetails]);

  useEffect(() => {
    if (assetInfo?.bookingQuantity && assetInfo?.bookingQuantity > 0) {
      setQuantity(assetInfo.bookingQuantity);
    } else {
      setQuantity(0);
    }
  }, [assetInfo]);
  return (
    <>
      <PriceSummaryBlock
        typeOfAsset={typeOfAsset}
        asset={asset}
        isMobileView={isMobileView}
        totalPrice={totalPrice}
      />
      <PriceBreakDownBlock
        setTotalPrice={setTotalPrice}
        isAvailable={isAvailable}
      >
        {priceDetails && priceDetails.length >= 0 && (
          <PriceBreakDown
            totalPrice={totalPrice}
            quantity={quantity}
            bookingPrice={assetInfo?.price}
            typeOfAsset={typeOfAsset}
            helpText={helpText}
          />
        )}
      </PriceBreakDownBlock>
    </>
  );
}
