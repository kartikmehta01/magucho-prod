import 'assets/style/styles';

import { categorySubtitle, categoryTitle } from 'constants/static';

import Category from 'components/Categories';
import { Container } from '@/React-Bootstrap';
import ListingCarousel from 'elements/ListingCarousel';
import { getCategorySlides } from 'lib/helper/functional';

export default function AllCategories() {
  const optionalSlides = getCategorySlides();

  return (
    <div className="explore-container main-container">
      <section className="top-carousal">
        <ListingCarousel optionalSlides={optionalSlides} />
      </section>
      <section className="cat-list">
        <Container>
          <Category title={categoryTitle} subTitle={categorySubtitle} />
        </Container>
      </section>
    </div>
  );
}
