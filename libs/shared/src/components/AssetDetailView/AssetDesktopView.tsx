import { AssestTypes, AssetDetails } from '@/types';

import { BOOKING_PLACEHOLDER } from '@/assets/images';
import { Container } from '@/React-Bootstrap';
import DesktopBookingWrapper from '@/features/Booking/components/BookingButton/DesktopBookingWrapper';
import DetailGallery from './DetailsGallery';
import DetailPageHeader from './DetaislHeader';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import InfoSectionList from './InfoSectionsList';
import { getImagesArray } from 'lib/helper/functional';

export type AssetDetailDesktopViewProps = {
  asset: AssetDetails;
  typeOfAsset: AssestTypes;
  disableActions?: boolean;
  slug?: string;
  hideReviewRating?: boolean;
};

export default function AssetDetailDesktopView({
  asset,
  typeOfAsset,
  disableActions = false,
  slug,
  hideReviewRating = false,
}: AssetDetailDesktopViewProps) {
  return (
    <section className="product-detail">
      <Container>
        <DetailPageHeader
          disableActions={disableActions}
          assetItem={asset}
          showLocation={true}
          typeOfAsset={typeOfAsset}
          slug={slug}
        />
        <DetailGallery Images={[...getImagesArray(asset?.images)]} />
        <div className="detail-container">
          {/* detail left */}
          <div className="detail-left">
            <InfoSectionList
              asset={asset}
              typeOfAsset={typeOfAsset}
              hideReviewRating={hideReviewRating}
            />
          </div>
          {/* End left */}

          {/* detail right */}
          {/* //FIXME: This should be a seperate component*/}

          <div className="detail-right sticky-top">
            {!disableActions ? (
              <DesktopBookingWrapper
                asset={asset}
                typeOfAsset={typeOfAsset}
                isMobileView={false}
              />
            ) : (
              <div className="booking-container">
                <div className="text-center">
                  <ImageWithPlaceholder
                    src={BOOKING_PLACEHOLDER}
                    width={100}
                    height={100}
                    alt="not available"
                    className="no-booking-img"
                  />
                  <p>
                    Booking information will be displayed here on the user
                    portal.
                  </p>
                </div>
              </div>
            )}
          </div>
          {/* End detail right */}
        </div>
      </Container>
    </section>
  );
}
