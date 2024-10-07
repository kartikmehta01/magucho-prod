'use client';

import { AssestTypes, AssetDetails } from '@/types';
import useWindowWidth, { mediumScreenSize } from 'hooks/useWindowWidth';
import BookingWrapper from '../../BookingWrapper';

export default function DesktopBookingWrapper({
  asset,
  typeOfAsset,
  isMobileView = false,
}: {
  asset: AssetDetails;
  typeOfAsset: AssestTypes;
  isMobileView?: boolean;
}) {
  const windowWidth = useWindowWidth();
  if (windowWidth >= mediumScreenSize || isMobileView) {
    return (
      <BookingWrapper
        asset={asset}
        typeOfAsset={typeOfAsset}
        isMobileView={isMobileView}
      />
    );
  }
  return null;
}
