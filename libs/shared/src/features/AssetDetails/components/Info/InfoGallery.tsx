import CustomImage from '@/elements/ImageWithPlaceholder';
import Gallery from '@/components/Gallery';
import { ImageWithAlt } from '@/types';
import { useMemo } from 'react';

export type DetailPageGalleryPops = {
  Images: ImageWithAlt[];
  primaryImageHeight?: number;
  primaryImageWidth?: number;
  isModal?: boolean;
};

export default function InfoGallery({
  Images,
  primaryImageHeight = 300,
  primaryImageWidth = 450,
  isModal = false,
}: DetailPageGalleryPops) {
  if (Images.length === 0) return null;

  const findPrimaryImage = useMemo(() => {
    const foundImage = Images.find((item) => item.isPrimary);
    return foundImage ?? Images[0];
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
            <CustomImage
              src={findPrimaryImage.img}
              alt={findPrimaryImage.alt}
              width={primaryImageWidth}
              height={primaryImageHeight}
              className="product-image"
            />
          </div>
          <div style={{ display: 'none' }} className="sub-image-container">
            <div className="inner-images">
              {Images.map((one, index) => {
                return (
                  <div
                    key={index}
                    className={`sub-image ${
                      !(!one.isPrimary && index < 5) ? 'd-none' : ''
                    }`}
                  >
                    <a
                      data-fancybox="gallery"
                      data-caption={one.groupTag}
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
    </div>
  );
}
