import CustomImage from 'elements/ImageWithPlaceholder';
import { StaticImageData } from 'next/image';
import { memo } from 'react';

interface HomeBannerSliderItemProps {
  description: string;
  img: StaticImageData | string;
  title: {
    start: string;
    bold: string;
    end: string;
  };
}

const HomeBannerSliderItem = ({
  description,
  img,
  title,
}: HomeBannerSliderItemProps) => {
  return (
    <div className="carousel-inner">
      <div className="inner-center-content">
        <h2>
          {title.start} <span> {title.bold} </span> {title.end}
        </h2>
        <p>{description}</p>
      </div>
      <CustomImage
        loading="eager"
        src={img}
        alt={title?.start}
        width={648}
        height={498}
        priority
        className="slider-image"
      />
    </div>
  );
};

export default memo(HomeBannerSliderItem);
