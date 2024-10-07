import { BOOK, DISCOVER, EXPERIENCE, SHARE_IC } from '@/assets/images';
import { Col, Container, Row } from '@/React-Bootstrap';

import CustomImage from 'elements/ImageWithPlaceholder';

const HowItWorks = () => {
  return (
    <section className="work">
      <Container>
        <h2 className="section-title">
          How <span>Magucho</span> Works
        </h2>
        <p className="sub-text">
          At Magucho, we offer the freedom to book experiences on your own
          terms. Whether you're looking for a last-minute adventure or planning
          ahead, our platform ensures you can pay quickly and enjoy a flexible
          schedule that fits your needs.
        </p>

        <Row>
          <Col md={6} lg={3}>
            <div className="card">
              <div className="card-body">
                <div className="card-image">
                  <CustomImage
                    src={DISCOVER}
                    alt={'Discover'}
                    width={36}
                    height={36}
                    className="icon"
                  />
                </div>
                <h3 className="card-title">Discover</h3>
                <ul>
                  <li>
                    Find curated masterclasses and experiences tailored to you.
                  </li>
                </ul>
              </div>
            </div>
          </Col>
          <Col md={6} lg={3}>
            <div className="card">
              <div className="card-body">
                <div className="card-image">
                  <CustomImage
                    src={BOOK}
                    alt={'Book'}
                    width={36}
                    height={36}
                    className="icon"
                  />
                </div>
                <h3 className="card-title">BOOK</h3>
                <ul>
                  <li>Easily reserve your spot in just a few clicks.</li>
                </ul>
              </div>
            </div>
          </Col>
          <Col md={6} lg={3}>
            <div className="card">
              <div className="card-body">
                <div className="card-image">
                  <CustomImage
                    src={EXPERIENCE}
                    alt={'Experience'}
                    width={36}
                    height={36}
                    className="icon"
                  />
                </div>
                <h3 className="card-title">Experience</h3>
                <ul>
                  <li>Engage in enriching activities led by experts.</li>
                </ul>
              </div>
            </div>
          </Col>
          <Col md={6} lg={3}>
            <div className="card mb-0">
              <div className="card-body">
                <div className="card-image">
                  <CustomImage
                    src={SHARE_IC}
                    alt={'Share'}
                    width={36}
                    height={36}
                    className="icon"
                  />
                </div>
                <h3 className="card-title">Share</h3>
                <ul>
                  <li>Share your experiences and inspire others.</li>
                </ul>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default HowItWorks;
