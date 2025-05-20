'use client';

import { ARROWBACK, SHARE } from '@/assets/images';
import { Carousel, CarouselItem } from '@/React-Bootstrap';
import { useCallback, useEffect, useRef, useState } from 'react';

import { AssetDetailDesktopViewProps } from './AssetDesktopView';
import BookmarkButton from '@/elements/BookmarkButton';
import CustomImage from 'elements/ImageWithPlaceholder';
import DetailPageHeader from '@/components/AssetDetailView/DetaislHeader';
import Gallery from '@/components/Gallery';
import InfoSectionList from './InfoSectionsList';
import Link from 'next/link';
import MobileBookingBtn from '@/features/training/components/MobileBookingBtn';
import { Share } from '../ShareItem';
import { getImagesArray } from 'lib/helper/functional';
import { usePathname } from 'next/navigation';
import useShare from 'hooks/useShare';

export default function AssetDetailMobileView({
  asset,
  typeOfAsset,
  slug,
}: AssetDetailDesktopViewProps) {
  const Images: any = getImagesArray(asset?.images);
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
      shareToSocial();
    },
    [pathName],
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
    // clean up
    return () => window.removeEventListener('click', handleClick);
  }, [shareUrl]);

  return (
    <section className="product-detail product-mobile">
      <div className="detail-mobile-header">
        <div className="icon-container">
          <Link className="back-btn" href={`/listing/${typeOfAsset}`}>
            <CustomImage src={ARROWBACK} alt="back" width={20} height={20} />
          </Link>
        </div>
        <h3 className="heading">{asset?.name}</h3>
        <div className="icon-container icon-white">
          <div className="btn-container pos-relative" ref={shareRef}>
            <Link href={'#'} title="Share" onClick={setCurrentUrl}>
              <CustomImage src={SHARE} alt="Share" width={24} height={24} />
            </Link>
            <BookmarkButton
              isWishlisted={asset.isWishlisted}
              slug={asset.slug}
              id={asset.id}
              typeOfAsset={typeOfAsset}
              isDetails={true}
              isDesktop={false}
            />
            {shareUrl && (
              <Share shareUrl={shareUrl} setShareUrl={setShareUrl} />
            )}
          </div>
        </div>
      </div>

      <Gallery
        options={{
          Carousel: {
            infinite: false,
          },
        }}
      >
        <Carousel indicators={false} touch={true}>
          {Images.map((one: any, index: any) => (
            <CarouselItem key={one.img + index}>
              <a
                data-fancybox="gallery"
                data-caption={one?.alt ?? 'magucho'}
                href={one.img.toString()}
              >
                <CustomImage
                  src={one.img}
                  alt={one.alt}
                  width={414}
                  height={259}
                />
              </a>
            </CarouselItem>
          ))}
        </Carousel>
      </Gallery>
      <div className="mobile-header-container">
        <DetailPageHeader
          slug={slug}
          assetItem={asset}
          typeOfAsset={typeOfAsset}
          showLocation={true}
          isFromMobile={true}
        />
      </div>
      <InfoSectionList typeOfAsset={typeOfAsset} asset={asset} />
      <div className="booking-container">
        <MobileBookingBtn
          asset={asset}
          typeOfAsset={typeOfAsset}
          priceOptions={asset.priceOptions}
        />
      </div>
    </section>
  );
}
