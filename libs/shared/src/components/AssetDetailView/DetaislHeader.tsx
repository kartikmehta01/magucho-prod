'use client';

import { AssestTypes, AssetDetails, Location } from '@/types';
import { CALANDERTODAY, SHARE } from '@/assets/images';
import { useCallback, useEffect, useRef, useState } from 'react';

import { APPLICATION_ENDPOINTS } from 'constants/endpoints';
import BookmarkButton from '@/elements/BookmarkButton';
import CustomImage from '../../elements/ImageWithPlaceholder';
import ImageWithPlaceholder from '../../elements/ImageWithPlaceholder';
import Link from 'next/link';
import LocationCard from '../LocationCard';
import { Share } from '../ShareItem';
import { refetchServerCalls } from 'serverActions';
import { returnMappedArrayTags } from 'lib/helper/functional';
import useOnLogout from 'hooks/useLogout';
import { usePathname } from 'next/navigation';
import useShare from 'hooks/useShare';
import { Tooltip as ReactTooltip } from 'react-tooltip';
export type DetailPageHeaderPops = {
  assetItem: AssetDetails;
  showLocation?: boolean;
  disableActions?: boolean;
  isFromMobile?: boolean;
  slug?: string;
  typeOfAsset?: AssestTypes;
};

export default function DetailPageHeader({
  assetItem,
  typeOfAsset,
  showLocation = false,
  disableActions = false,
  isFromMobile = false,
  slug,
}: DetailPageHeaderPops) {
  const refetchDetails = () => {
    refetchServerCalls(
      `${
        typeOfAsset === AssestTypes.TRAINING
          ? AssestTypes.TRAINING
          : AssestTypes.EXPERIENCE
      }-${slug}`,
    );
  };
  useOnLogout(refetchDetails);
  const [shareUrl, setShareUrl] = useState<string>('');
  const pathName = usePathname();
  const BaseURL = String(process.env.NEXT_PUBLIC_APP_URL);

  const shareToSocial = useShare({
    pathName: pathName || "",
    baseUrl: BaseURL,
    callBack: setShareUrl,
  });

  const setCurrentUrl = useCallback(
    async (e: any) => {
      e.preventDefault();
      if (disableActions) {
        return;
      }
      shareToSocial();
    },
    [pathName, disableActions],
  );

  const shareRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // only add the event listener when the dropdown is opened
    if (!shareUrl) return;
    function handleClick(event: any) {
      if (
        shareRef.current &&
        !shareRef.current.contains(event.target) &&
        shareUrl
      ) {
        setShareUrl('');
      }
    }
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [shareUrl]);

  return (
    <>
      <div className="product-detail-title">
        <div className="d-flex">
          <h2 className="page-title"> {assetItem?.name}</h2>
        </div>
        <div className="content-section flex-wrap">
          {assetItem?.companySlug && (
            <div className="vendor-product-card">
              <span>Organized By </span>
              <Link
                target="_blank"
                onClick={(e) => {
                  if (disableActions) e.preventDefault();
                }}
                href={`${APPLICATION_ENDPOINTS.COMANY_DETAILS.replace(
                  ':slug',
                  assetItem.companySlug,
                )}`}
              >
                {assetItem.companyName}
              </Link>
            </div>
          )}
          {showLocation && (
            <>
              <div className="divider-pipe no-pipe-on-mobile">|</div>
              <div className="user-rating">
                <LocationCard
                  isMap={false}
                  location={assetItem?.primaryLocation as Location}
                  isFullText={false}
                />
              </div>
            </>
          )}
          {assetItem?.duration && assetItem.duration > 1 && (
            <>
              <div className="divider-pipe">|</div>
              <div className="calendar-card">
                <ImageWithPlaceholder
                  src={CALANDERTODAY}
                  height={10}
                  width={10}
                  alt="calendar"
                />
                <span className="ml-4">{assetItem.duration} Days Event</span>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="header-with-btn">
        <div className="d-flex mb-3 mb-md-0">
          {/* <div className="user-rating">
              <CustomImage src={STARRATING} alt="Rating" width={17} height={17} />
              {rating} · {ratingText}
            </div> */}
          <div className="text ms-0">
            {assetItem?.categoryName}
            {returnMappedArrayTags(assetItem?.tags).length > 0 ? ' | ' : ''}
            {returnMappedArrayTags(assetItem?.tags)?.map((item) => (
              <span className="user-tag" key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="btn-container pos-relative" ref={shareRef}>
          <Link
            data-tooltip-id={assetItem?.slug}
            href={'#'}
            onClick={setCurrentUrl}
          >
            <CustomImage src={SHARE} alt="Share" width={24} height={24} />
            <ReactTooltip
              className="z-9"
              clickable={true}
              place="top"
              id={assetItem?.slug}
              content={`Share this ${typeOfAsset ?? ''}`}
            />
            Share
          </Link>
          <BookmarkButton
            disableActions={disableActions}
            isWishlisted={assetItem.isWishlisted}
            slug={assetItem.slug}
            id={assetItem.id}
            typeOfAsset={typeOfAsset}
            isDetails={isFromMobile ? false : true}
          />
          {shareUrl && <Share shareUrl={shareUrl} setShareUrl={setShareUrl} />}
        </div>
      </div>
    </>
  );
}
