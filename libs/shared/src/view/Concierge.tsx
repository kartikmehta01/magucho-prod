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

import ConciergeRequestForm from '@/features/admin/components/ConciergeRequestForm';
import CustomImage from 'elements/ImageWithPlaceholder';
import PartnerWithUsLogos from '@/components/PartnerWithUsLogs';

export default function ConciergeView() {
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
                  <h4 className="section-title">Concierge</h4>
                  <p className="sub-text">
                    Got a big group, a school, a club, or even just a bunch of
                    friends itching for a new adventure? Hit us up! We’ll
                    customize experiences and training just for you and make it an
                    unforgettable time.
                  </p>
                  <div className="btn-container">
                    <Button
                      variant="outline-light"
                      type="button"
                      onClick={handleClick}
                    >
                      Request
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
            <h4 className="section-title">Your Needs Our Solution</h4>
            <p>
              Big groups need special touches! At Magucho, we team up with
              diverse partners to craft tailored itineraries that perfectly
              match your needs. After understanding your requirements, we’ll
              stitch together the ideal experiences or training. Plus, we
              simplify things by consolidating payments into a single, easy
              link!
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
            <h4 className="section-title">Concierge Benefits</h4>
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
                    Let’s dive into what your group needs and make it awesome!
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
                    Craft a custom itinerary just for you after teaming up with
                    our partners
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
                    Streamline your booking with a single, hassle-free payment
                    link!
                  </p>
                </div>
              </Col>
            </Row>
          </Container>
        </section>
        <PartnerWithUsLogos title="Who we work with" />
        <section className="bg-black text-white contact-us" ref={ref}>
          <Container>
            <h4 className="section-title">Make a concierge request here</h4>
            <div className="help-container">
              <ConciergeRequestForm />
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
