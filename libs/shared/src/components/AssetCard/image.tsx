'use client';

import { AssestTypes, AssetListingItem, LocationWithAddress } from '@/types';

import { CARDDATE } from '@/assets/images';
import { Card } from '@/React-Bootstrap';
import CustomImage from 'elements/ImageWithPlaceholder';
import Link from 'next/link';
import LocationCard from '../LocationCard';
import { generateLabel } from '@/features/Booking/constant/static';
import { getAssetMappedUrl } from 'lib/helper/asset.helper';
import { memo } from 'react';

interface AssetCardImageProps<T> {
  asset: AssetListingItem & T;
  typeOfAsset: AssestTypes;
  className?: string;
}

const AssetCardImage = ({
  asset,
  typeOfAsset,
  className,
}: AssetCardImageProps<{
  endDate?: string;
  startDate?: string;
  primaryLocation?: LocationWithAddress;
}>) => (
  <Card className={className}>
    <Link href={getAssetMappedUrl({ assetItem: asset, typeOfAsset })} className="card-link">
      <CustomImage
        src={asset.primaryImagePublicUrl}
        alt={asset.name}
        width={600}
        height={500}
        className="img-fluid"
      />
      <Card.ImgOverlay>
        <div className="card-top">
          <div className="badge">{asset.categoryName}</div>
          {Math.floor(asset.avgRating ?? 0) > 0 && (
            <div className="rating">
              {Array(Math.floor(asset.avgRating ?? 0))
                .fill(null)
                .map((_) => (
                  <span className="star" key={_}></span>
                ))}
            </div>
          )}
        </div>
        <div className="card-bottom">
          <Card.Title>{asset?.name}</Card.Title>
          <Card.Text>{asset?.shortDescription}</Card.Text>
          <div className="card-venue">
            <div className="left-section">
              <div className="image-with-text">
                {asset.primaryLocation && (
                  <LocationCard
                    location={asset.primaryLocation}
                    isMap={false}
                    isFullText={false}
                  />
                )}
              </div>
              <div className="image-with-text">
                <CustomImage src={CARDDATE} alt="Date" width={18} height={18} />
                <span>
                  {asset.startDate &&
                    generateLabel(asset.startDate, asset.endDate)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Card.ImgOverlay>
    </Link>
  </Card>
);

export default memo(AssetCardImage);
