'use client';

import 'assets/style/styles';

import {
  ARROW,
  BANNER,
  BGTILE,
  CARING,
  PEOPLE,
  STARPEOPLE,
} from '@/assets/images';
import { Button, Col, Container, Row } from '@/React-Bootstrap';
import { useCallback, useRef } from 'react';

import CustomImage from 'elements/ImageWithPlaceholder';
import PartnerWithUsLogos from '@/components/PartnerWithUsLogs';
import VenderOnBoardingForm from '@/features/vendor/components/VendorRequestForm';

export default function PartnerWithUs() {
  const ref = useRef<HTMLDivElement>(null);
  const handleClick = useCallback(() => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth' });

      const top =
        ref.current.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, [ref]);
  return (
    <div className="main-container">
      <div className="partner-container">
        <section className="bg-black text-white work">
          <Container>
            <Row>
              <Col md={5}>
                <div className="content-container">
                  <h4 className="section-title">Apply and List</h4>
                  <p className="sub-text">
                    List your experiences and training with us to captivate new
                    audiences and spotlight your unique offerings!
                  </p>
                  <div className="btn-container">
                    <Button
                      variant="outline-light"
                      type="button"
                      onClick={handleClick}
                    >
                      Contact Us
                    </Button>
                  </div>
                </div>
              </Col>
              <Col md={7}>
                <div className="image-container">
                  <CustomImage
                    src={BANNER}
                    alt="Banner"
                    width={624}
                    height={416}
                  />
                </div>
              </Col>
            </Row>
          </Container>
          <CustomImage
            src={BGTILE}
            alt="Tile"
            width={618}
            height={245}
            className="bg-tile"
          />
        </section>
        <section className="text-only">
          <Container>
            <h4 className="section-title">Your Passion. Our solution</h4>
            <p>
              We love meeting enthusiastic folks ready to share their unique
              experiences and training! Our platform makes it easy to list,
              sell, and manage your offerings while reaching new audiences.
              Plus, we’ll help fine-tune your product, offer handy tips, and
              give it a boost to our growing community. Let’s make your amazing
              experiences shine!
            </p>
            <CustomImage
              src={ARROW}
              alt="Arrow"
              width={20}
              height={124}
              className="arrow"
            />
          </Container>
        </section>
        <section className="benefit">
          <Container>
            <h4 className="section-title">Vendor Benefits</h4>
            <Row>
              <Col md={4}>
                <div className="benifit-box">
                  <CustomImage
                    src={PEOPLE}
                    alt="People"
                    width={90}
                    height={90}
                  />
                  <p>
                    <strong>Connect with Communities:</strong> Engage with
                    travelers as well as established networks of interests,
                    work, and friendships.
                  </p>
                </div>
              </Col>
              <Col md={4}>
                <div className="benifit-box">
                  <CustomImage
                    src={CARING}
                    alt="Cairing"
                    width={90}
                    height={90}
                  />
                  <p>
                    <strong> Collaborate with Brands:</strong> Boost your income
                    by partnering with our trusted brands.
                  </p>
                </div>
              </Col>
              <Col md={4}>
                <div className="benifit-box">
                  <CustomImage
                    src={STARPEOPLE}
                    alt="Star performer"
                    width={90}
                    height={90}
                  />
                  <p>
                    <strong>Elevate Your Service:</strong> Leverage our quality
                    standards to make your offerings more memorable and
                    shareable.
                  </p>
                </div>
              </Col>
            </Row>
          </Container>
        </section>
        <PartnerWithUsLogos title={'Our network'} />
        <section className="bg-black text-white contact-us" ref={ref}>
          <Container>
            {/* <h4 className="section-title">Join us on our journey to success</h4> */}
            <div className="help-container">
              <VenderOnBoardingForm />
            </div>
          </Container>
          <CustomImage
            src={BGTILE}
            alt="Tile"
            width={618}
            height={245}
            className="bg-tile"
          />
          <CustomImage
            src={BGTILE}
            alt="Tile"
            width={618}
            height={245}
            className="bg-tile right"
          />
        </section>
      </div>
    </div>
  );
}
