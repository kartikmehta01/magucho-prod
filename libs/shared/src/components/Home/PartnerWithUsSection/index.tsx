import { APPLICATION_ENDPOINTS } from 'constants/endpoints';
import { BANNER } from '@/assets/images';
import { Container } from '@/React-Bootstrap';
import CustomImage from 'elements/ImageWithPlaceholder';
import Link from 'next/link';
import { memo } from 'react';

const PartnerWithUsSection = () => {
  return (
    <section className="partner-section">
      <Container>
        <div className="image-with-content">
          <div className="image-container">
            <CustomImage
              src={BANNER}
              alt="Banner"
              width={571}
              height={553}
              className="top-banner-img"
            />
          </div>
          <div className="content-container">
            <h4 className="section-title">
              Partner <span>With Us!</span>
            </h4>
            <p className="sub-text">
              List your experiences and training with us to captivate new
              audiences and spotlight your unique offerings!
            </p>
            <div className="btn-container">
              <Link
                className="btn btn-primary"
                href={APPLICATION_ENDPOINTS.PARTNER}
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default memo(PartnerWithUsSection);
