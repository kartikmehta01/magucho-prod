'use client';

import { AssestTypes, AssetListingItem } from '@/types';

import { Col } from '@/React-Bootstrap';
import CustomImage from 'elements/ImageWithPlaceholder';
import Link from 'next/link';
import { getAssetMappedUrl } from 'lib/helper/asset.helper';
import { memo } from 'react';

interface AssetCardSmallProps {
  asset: AssetListingItem;
  typeOfAsset: AssestTypes;
}

const AssetCardSmall = ({ asset, typeOfAsset }: AssetCardSmallProps) => (
  <Col>
    <Link href={getAssetMappedUrl({ assetItem: asset, typeOfAsset })}>
      <div className="slider-list">
        <div className="slider-card">
          <div className="card-image">
            <CustomImage
              src={asset.primaryImagePublicUrl}
              alt="Adventure Training"
              width={271}
              height={250}
            />
          </div>
          <div className="card-body">
            <h4 className="card-title">{asset.name}</h4>
            <p className="card-text">{asset.shortDescription}</p>
          </div>
        </div>
      </div>
    </Link>
  </Col>
);

export default memo(AssetCardSmall);
