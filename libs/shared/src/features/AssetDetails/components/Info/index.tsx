'use client';

import { AssestTypes, AssetDetails } from '@/types';

import AssetDetailDesktopView from '@/components/AssetDetailView/AssetDesktopView';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function AssetInfo({
  assetData,
  isModal = false,
  typeOfAsset,
  hideReviewRating = false
}: {
  assetData?: AssetDetails;
  isModal?: boolean;
  typeOfAsset?: AssestTypes;
  hideReviewRating?:boolean;
}) {
  if (!assetData?.name) {
    return <LoadingSpinner extraClass="listing-spinner" />;
  }

  return (
    <div className="product-info form-card vendor-asset-info-view admin-assets-main-section">
      <div className="main-container full-page-height">
        <AssetDetailDesktopView
          disableActions={true}
          asset={assetData}
          hideReviewRating={hideReviewRating}
          typeOfAsset={typeOfAsset ?? AssestTypes.EXPERIENCE}
        />
      </div>
    </div>
  );
}
