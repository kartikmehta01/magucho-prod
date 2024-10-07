import BookingButton from '@/features/Booking/components/BookingButton';
import { CheckoutButtonProp } from '.';
import { Button } from '@/React-Bootstrap';
import { AssestTypes, ReferralRequestStatus } from '@/types';
import { useCallback } from 'react';
import { useAppSelector } from '@/hooks';
import PriceSummaryBlock from '@/features/Booking/components/BookingButton/PriceSummaryBlock';
import { capitalizeFirstLetter } from 'lib/helper/functional';

interface StatusDependentButtonProp extends CheckoutButtonProp {
  handleRequest: () => void;
  checkIfProductAvailable: () => boolean;
  setRefetchSlots?: () => void;
}

export default function StatusDependentButton({
  typeOfAsset,
  asset,
  isMobileView,
  handleRequest,
  checkIfProductAvailable,
  setRefetchSlots,
}: StatusDependentButtonProp) {
  const { selectedServiceLocation } = useAppSelector(
    (state) => state.locationSlice,
  );

  const serviceLocationSlugExist = useCallback(() => {
    if (typeOfAsset !== AssestTypes.PRODUCT) {
      return true;
    }
    if (asset.serviceLocations) {
      const exist = asset.serviceLocations.find((item) => {
        if (selectedServiceLocation) {
          return item.slug === selectedServiceLocation;
        }
        return false;
      });
      if (exist) {
        return true;
      }
    }
    return false;
  }, [selectedServiceLocation]);

  return (
    <>
      {!asset.isRequestOnly ||
      asset.requestStatus === ReferralRequestStatus.APPROVED ? (
        <BookingButton
          typeOfAsset={typeOfAsset}
          productSlugExist={serviceLocationSlugExist}
          onClick={checkIfProductAvailable}
          asset={asset}
          isMobileView={isMobileView}
          setRefetchSlots={setRefetchSlots}
        />
      ) : (
        <>
          <PriceSummaryBlock
            typeOfAsset={typeOfAsset}
            asset={asset}
            isMobileView={isMobileView}
            totalPrice={undefined}
          />
          <Button variant="primary" className="w-100" onClick={handleRequest}>
            {!asset.requestStatus ||
            asset.requestStatus === ReferralRequestStatus.REJECTED
              ? `Unlock this ${typeOfAsset}`
              : `Request is ${capitalizeFirstLetter(asset.requestStatus?.toLowerCase())}`}
          </Button>
        </>
      )}
    </>
  );
}
