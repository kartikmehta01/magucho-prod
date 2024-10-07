'use client';

import { AssestTypes, AssetDetails } from '@/types';

import CheckoutButton from '@/components/CheckoutButton';
import useWindowWidth, { mediumScreenSize } from 'hooks/useWindowWidth';

type BookingSectionProp = {
  asset: AssetDetails;
  typeOfAsset: AssestTypes;
  isMobileView: boolean;
  setRefetchSlots?: () => void;
};

export default function BookingSection({
  asset,
  typeOfAsset,
  isMobileView,
  setRefetchSlots,
}: BookingSectionProp) {
  const windowWidth = useWindowWidth();
  return (
    <>
      {(windowWidth >= mediumScreenSize || isMobileView) && (
        <CheckoutButton
          setRefetchSlots={setRefetchSlots}
          typeOfAsset={typeOfAsset}
          asset={asset}
          isMobileView={false}
        />
      )}
    </>
  );
}
