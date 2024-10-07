import {
  AssestTypes,
  AssetDetails,
  PriceOptionDto,
  ReferralRequestStatus,
} from '@/types';

import CheckoutButton from '@/components/CheckoutButton';
import MobileBookingWrapper from '@/features/Booking/components/MobileBookingWrapper';
import useWindowWidth from 'hooks/useWindowWidth';

type InfoSectionProp = {
  asset: AssetDetails;
  typeOfAsset: AssestTypes;
  priceOptions: PriceOptionDto[];
};

export default function MobileBookingBtn({
  asset,
  typeOfAsset,
  priceOptions,
}: InfoSectionProp) {
  const windowWidth = useWindowWidth();
  return (
    <>
      {windowWidth < 768 &&
      typeOfAsset !== AssestTypes.PRODUCT &&
      (!asset.isRequestOnly ||
        asset.requestStatus === ReferralRequestStatus.APPROVED) ? (
        <MobileBookingWrapper
          asset={asset}
          typeOfAsset={typeOfAsset}
          isMobileView={true}
        />
      ) : (
        windowWidth < 768 &&
        typeOfAsset !== AssestTypes.PRODUCT &&
        asset.isRequestOnly &&
        (!asset.requestStatus ||
          asset.requestStatus !== ReferralRequestStatus.APPROVED) && (
          <div className="header-with-btn booking-container">
            <CheckoutButton
              typeOfAsset={typeOfAsset}
              asset={asset}
              isMobileView={true}
            />
          </div>
        )
      )}
    </>
  );
}
