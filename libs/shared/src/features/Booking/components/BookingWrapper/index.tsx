'use client';

import {
  AssestTypes,
  AssetDetails,
  PriceOptionDto,
  ReferralRequestStatus,
} from '@/types';
import { memo, useCallback, useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/hooks';

import AssetPriceInformation from '../BookingButton/AssetPriceInformation';
import BookingSection from '@/components/CheckoutButton/BookingSection';
import BookingSlotSelection from '../BookingSlotSelection';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { NOTAVAILABLE } from '@/assets/images';
import { NUMBER } from '@/constants';
import ScheduleSelectionBtn from '../ScheduleSelectionBtn';
import { removeBookingData } from '@/segments/booking.slice';
import { shortenPara } from 'lib/helper/functional';
import { useSearchParams } from 'next/navigation';
import LoadingSpinner from '@/components/LoadingSpinner';

const BookingWrapper = memo(
  ({
    asset,
    typeOfAsset,
    isMobileView = false,
  }: {
    asset: AssetDetails;
    typeOfAsset: AssestTypes;
    isMobileView?: boolean;
  }) => {
    const dispatch = useAppDispatch();
    const params = useSearchParams();

    useEffect(() => {
      const toRemove = params?.get('edit');
      if (toRemove === null || toRemove === 'false') {
        dispatch(removeBookingData());
      }
    }, [params?.get('edit'), dispatch]);

    const { selectedSlot, slotPriceOptionSelected } = useAppSelector(
      (state) => state.bookingSlice,
    );
    const [optionSelected, setOptionSelected] = useState<PriceOptionDto>();
    const [isSchedulePresent, setIsSchedulePresent] = useState<boolean>(true);
    const [refetchSlots, setRefetchSlots] = useState<boolean>();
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
            selectedSlot.bookedQuantity + count > selectedSlot.quantity
          ) {
            return false;
          }
          return true;
        }
      }
      return false;
    };
    const handleSlotRefetch = useCallback(() => {
      setRefetchSlots(true);
    }, []);
    const { pageLoader } = useAppSelector((state) => state.loadingSlice);
    useEffect(() => {
      if (asset.priceOptions) {
        const defaultOption = asset.priceOptions.find((item) => item.isDefault);
        if (defaultOption && isAvailable()) {
          setOptionSelected(defaultOption);
        } else if (asset.priceOptions.length && isAvailable()) {
          setOptionSelected(asset.priceOptions[0]);
        }
      }
    }, [asset.priceOptions]);
    if (pageLoader) {
      return <LoadingSpinner extraClass="listing-spinner" />;
    }
    return (
      <>
        {isSchedulePresent ? (
          <div className={`booking-container `}>
            {!isMobileView && (
              <div className="booking-heading">Reserve your spot</div>
            )}
            {typeOfAsset !== AssestTypes.PRODUCT &&
              (!asset.isRequestOnly ||
                asset.requestStatus === ReferralRequestStatus.APPROVED) && (
                <div className="booking-schedule-container">
                  <ScheduleSelectionBtn
                    id={asset.id}
                    typeOfAsset={typeOfAsset}
                    isSchedulePresent={isSchedulePresent}
                    setIsSchedulePresent={setIsSchedulePresent}
                    isMobileView={isMobileView}
                  />
                </div>
              )}
            {/*TODO: when we have multiple options to offer
       <h4 className="small-heading">1 option available for 21/03</h4> */}
            {typeOfAsset !== AssestTypes.PRODUCT &&
              (!asset.isRequestOnly ||
                asset.requestStatus === ReferralRequestStatus.APPROVED) && (
                <div className="price-card">
                  <div className="card-heading">{asset.name}</div>
                  <div className="card-sub-head">
                    {shortenPara(asset.shortDescription, NUMBER.FOURTY)}
                  </div>
                  <AssetPriceInformation
                    isAvailable={isAvailable}
                    typeOfAsset={typeOfAsset}
                    withHeading={true}
                    isMobileView={isMobileView}
                    asset={asset}
                    basePrice={asset.basePrice || asset.bookingPrice}
                    optionSelected={optionSelected}
                    helpText={true}
                  />

                  <BookingSlotSelection
                    setRefetchSlots={setRefetchSlots}
                    refetchSlots={refetchSlots}
                    typeOfAsset={typeOfAsset}
                  />
                </div>
              )}
            <div className="btn-container">
              <BookingSection
                setRefetchSlots={handleSlotRefetch}
                asset={asset}
                typeOfAsset={typeOfAsset}
                isMobileView={isMobileView}
              />
            </div>
          </div>
        ) : (
          <div className="booking-container">
            <div className="text-center">
              <ImageWithPlaceholder
                src={NOTAVAILABLE}
                height={25}
                width={25}
                alt="not available"
                className="no-booking-img"
              />
            </div>
          </div>
        )}
      </>
    );
  },
);
export default BookingWrapper;
