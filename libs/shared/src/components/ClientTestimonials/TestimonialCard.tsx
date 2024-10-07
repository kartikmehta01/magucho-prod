import { Col, Container, Row } from '@/React-Bootstrap';

import CustomImage from 'elements/ImageWithPlaceholder';
import { StaticImageData } from '@/types';
import { memo } from 'react';

interface TestimonialCardProps {
  productImg: StaticImageData | string;
  userImage: StaticImageData | string;
  testimonial: string;
  name: string;
  designation: string;
}

const TestimonialCard = ({
  productImg,
  userImage,
  testimonial,
  name,
  designation,
}: TestimonialCardProps) => (
  <Container>
    <Row>
      <Col md={6}>
        <CustomImage
          src={productImg}
          alt="Product"
          width={580}
          height={438}
          className="carousal-image"
        />
      </Col>
      <Col md={6}>
        <p className="main-text">
          <span className="with-circle">&#8220;</span>
          {testimonial}
          <span>&#8221;</span>
        </p>
        <div className="chip-container">
          <div className="chip">
            <CustomImage
              src={userImage}
              alt="user"
              width={54}
              height={54}
              className="user-image"
            />
            <div className="user-content">
              <div className="user-title">{name}</div>
              <div className="user-info">{designation}</div>
            </div>
          </div>
        </div>
      </Col>
    </Row>
  </Container>
);

export default memo(TestimonialCard);
