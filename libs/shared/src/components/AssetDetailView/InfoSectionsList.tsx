import { AssestTypes, AssetDetails, ReferralRequestStatus } from '@/types';

import CalendorScheduling from '@/features/Booking/components/CalendorScheduling';
import DynamicSection from './DynamicSection';
import RefundPolicy from '@/features/Booking/components/RefundPolicy';
import ReviewRatingView from '@/features/rating/components/ReviewRatingView';

type InfoSectionsProps = {
  asset: AssetDetails;
  typeOfAsset: AssestTypes;
  hideReviewRating?: boolean;
};

export default function InfoSection({ asset, typeOfAsset, hideReviewRating =false }: InfoSectionsProps) {
  return (
    <>
      <DynamicSection
        title="Description"
        key={'dexcription'}
        html={asset?.description}
        isDefaultOpen={true}
      />
      {asset?.infoSections?.map((item, index) => (
        <DynamicSection
          key={item.title + index}
          title={item.title}
          html={item?.description}
        />
      ))}
      {asset?.documents && asset.documents.length > 0 && (
        <DynamicSection title="Documents" documents={asset?.documents} />
      )}
      {asset?.locationList && asset.locationList.length > 0 && (
        <DynamicSection title="Location" location={asset?.locationList} />
      )}
      {typeOfAsset === AssestTypes.PRODUCT && (
        <CalendorScheduling typeOfAsset={typeOfAsset} id={asset.id} />
      )}
      {typeOfAsset !== AssestTypes.PRODUCT && (
        <DynamicSection
          title={'Cancellation Policy'}
          isDefaultOpen={true}
          isHtml={false}
          jsx={
            <RefundPolicy
              typeOfAsset={typeOfAsset}
              isAlwaysShow
              slug={asset.slug}
            />
          }
        />
      )}
      {!hideReviewRating && <ReviewRatingView asset={asset} />}
    </>
  );
}
