'use client';

import CustomImage from '@/elements/ImageWithPlaceholder';
import Gallery from '@/components/Gallery';
import { ImageWithAlt } from '@/types';
import { SEARCH } from '@/assets/images';
import { useMemo } from 'react';

export type DetailPageGalleryPops = {
  Images: ImageWithAlt[];
};

export default function DetailGallery({ Images }: DetailPageGalleryPops) {
  if (Images.length === 0) return null;
  const findPrimaryImage = useMemo(() => {
    const foundImage = Images.find((item) => item.isPrimary);
    return foundImage ?? Images[0];
  }, [Images]);
  const nonPrimaryImage = useMemo(() => {
    return Images.filter((item) => !item.isPrimary);
  }, [Images]);

  return (
    <div className="show-btn-container">
      <Gallery
        options={{
          Carousel: {
            infinite: false,
          },
        }}
      >
        <div className="image-gallery">
          <div className="main-image">
            <a
              data-fancybox="gallery"
              data-caption={findPrimaryImage.alt ?? 'magucho'}
              href={findPrimaryImage.img.toString()}
            >
              <CustomImage
                src={findPrimaryImage.img}
                alt={findPrimaryImage.alt}
                width={604}
                height={377}
              />
            </a>
          </div>
          <div className="sub-image-container">
            <div className="inner-images">
              {nonPrimaryImage.map((one, index) => {
                return (
                  <div
                    key={index}
                    className={`sub-image ${!(index < 4) ? 'd-none' : ''}`}
                  >
                    <a
                      data-fancybox="gallery"
                      data-caption={one?.alt ?? 'magucho'}
                      href={one.img.toString()}
                    >
                      <CustomImage
                        src={one.img}
                        alt={one.alt}
                        width={255}
                        height={183}
                      />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Gallery>
      {nonPrimaryImage.length > 4 && (
        <div className="show-btn">
          <a
            href={'#gallery-1'}
            data-fancybox="gallery"
            title="Show all Photos"
          >
            <CustomImage
              noPlaceholder={true}
              src={SEARCH}
              alt="Main"
              width={14}
              height={14}
            />
            Show all Photos
          </a>
        </div>
      )}
    </div>
  );
}
