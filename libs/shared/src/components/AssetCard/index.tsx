import { AssestTypes, AssetListingItem } from 'types/asset';
import { Dispatch, SetStateAction } from 'react';
import {
  GetDateInStringFormat,
  returnMappedArrayTags,
} from 'lib/helper/functional';

import BookmarkButton from '@/elements/BookmarkButton';
import { Card } from '@/React-Bootstrap';
import CustomImage from '@/elements/ImageWithPlaceholder';
import Link from 'next/link';
import LocationCard from '../LocationCard';
import { STARRATING_START } from '@/assets/images';
import { getAssetMappedUrl } from 'lib/helper/asset.helper';

interface AssetCardProps {
  assetItem: AssetListingItem;
  typeOfAsset?: AssestTypes;
  Refetch?: Dispatch<SetStateAction<string>>;
  refetchContent?: string;
}

const getTheAssetAvailablityText = (startDate: string, endDate: string) => {
  if (new Date(startDate) < new Date()) {
    return `Available till ${GetDateInStringFormat(endDate)}`;
  }
  return `Available from ${GetDateInStringFormat(startDate)}`;
};

const AssetCard = ({
  assetItem,
  typeOfAsset,
  Refetch,
  refetchContent,
}: AssetCardProps) => {
  return (
    <Card className="product-card-box">
      <Link
        href={getAssetMappedUrl({
          assetItem,
          typeOfAsset: (typeOfAsset as AssestTypes) || assetItem?.assetType,
        })}
        className="listing-card"
      >
    <div className="card-image" 
      style={{
      width: '275px',
      height: '172px',
      overflow: 'hidden',
      position: 'relative',
      }}>
      <CustomImage
        src={assetItem?.primaryImagePublicUrl ?? ''}
        alt={assetItem.name}
        width={275}
        height={172}
        className="object-contain w-full h-full"
        />
      <BookmarkButton
        isWishlisted={assetItem.isWishlisted}
        slug={assetItem.slug}
        id={assetItem.id ?? assetItem.assetId}
        typeOfAsset={typeOfAsset ?? (assetItem.assetType as AssestTypes)}
        Refetch={Refetch}
        refetchContent={refetchContent}
        />
    </div>
        <Card.Body>
          <Card.Title>
            <span className="title ellipsis">{assetItem.name}</span>
            {assetItem?.avgRating !== 0 && (
              <span className="rating-pill">
                <CustomImage
                  src={STARRATING_START}
                  alt="Rating"
                  width={11}
                  height={11}
                />
                {assetItem?.avgRating &&
                  Number(assetItem?.avgRating).toFixed(1)}
              </span>
            )}
          </Card.Title>
          <Card.Text className="ellipsis company-name">
            Organized By <span>{assetItem?.companyName}</span>
          </Card.Text>
          {assetItem.primaryLocation && (
            <div className="ellipsis asset-card-location">
              <LocationCard
                isMap={false}
                location={assetItem.primaryLocation}
                isFullText={false}
              />
            </div>
          )}
          <Card.Text className="ellipsis">
            <span className="category-name">{assetItem.categoryName}</span>{' '}
            {returnMappedArrayTags(assetItem?.tags).length > 0 ? '| ' : ''}
            {returnMappedArrayTags(assetItem?.tags)?.map((item) => (
              <span className="user-tag" key={item}>
                {item}
              </span>
            ))}
          </Card.Text>
          {assetItem.shortDescription && (
            <Card.Text className="product-des">
              {assetItem.shortDescription}
            </Card.Text>
          )}
        </Card.Body>

        <Card.Footer>
          {assetItem.startDate && assetItem.endDate && (
            <Card.Text>
              {getTheAssetAvailablityText(
                assetItem.startDate,
                assetItem.endDate,
              )}
            </Card.Text>
          )}
          {assetItem?.bookingPrice && (
            <Card.Text className="price">
              Regular Price: <span>₹{assetItem?.bookingPrice}</span>
            </Card.Text>
          )}
        </Card.Footer>
      </Link>
    </Card>
  );
};

export default AssetCard;
