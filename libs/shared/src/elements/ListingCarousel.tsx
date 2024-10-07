'use client';

import Carousel from 'react-multi-carousel';
import CustomImage from './ImageWithPlaceholder';
import { responsive } from '../constants/ui';
import { useFilter } from '../context/FilterHook';

type ListingCarouselProps = {
  optionalSlides?: string[];
};

export default function ListingCarousel({
  optionalSlides,
}: ListingCarouselProps) {
  const { SLIDES } = useFilter();
  if (!SLIDES) {
    return;
  }

  return (
    <Carousel
      swipeable={true}
      draggable={true}
      showDots={true}
      // centerMode={true}
      responsive={responsive}
      ssr={true} // means to render carousel on server-side.
      infinite={true}
      // autoPlay={this.props.deviceType !== "mobile" ? true : false}
      autoPlaySpeed={1000}
      keyBoardControl={true}
      customTransition="all .5"
      transitionDuration={500}
      containerClass="carousel-container"
      removeArrowOnDeviceType={['tablet', 'mobile']}
      // deviceType={this.props.deviceType}
      dotListClass="custom-dot-list-style"
      itemClass=""
    >
      {optionalSlides
        ? optionalSlides.map((item, index) => (
            <div className="carousal-list" key={index}>
              <CustomImage src={item} alt="Slide" width={604} height={377} />
            </div>
          ))
        : SLIDES.map((item, index) => (
            <div className="carousal-list" key={index}>
              <CustomImage src={item} alt="Slide" width={604} height={377} />
            </div>
          ))}
    </Carousel>
  );
}
