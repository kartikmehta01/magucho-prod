'use client';

import { Container, Nav } from '@/React-Bootstrap';
import { EVENTS, EXPLORE, PARTNER, TRAINING, WIDGET } from '@/assets/images';

import { APPLICATION_ENDPOINTS } from 'constants/endpoints';
import CustomImage from 'elements/ImageWithPlaceholder';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NavBar() {
  const pathname = usePathname();

  return (
    <>
      <div
        className={`subheader ${pathname === APPLICATION_ENDPOINTS.HOME ? 'home' : ''}`}
      >
        <Container>
          <Nav defaultActiveKey="/explore" as="ul">
            <Nav.Item as="li">
              <Link
                className={`nav-link ${
                  pathname === APPLICATION_ENDPOINTS.EXPERIENCE_LISTING
                    ? 'active'
                    : ''
                }`}
                href={APPLICATION_ENDPOINTS.EXPERIENCE_LISTING}
              >
                <CustomImage
                  noPlaceholder={true}
                  src={EVENTS}
                  alt="experience"
                  width={16}
                  height={16}
                />
                Experiences
              </Link>
            </Nav.Item>
            <Nav.Item as="li">
              <Link
                className={`nav-link ${
                  pathname === APPLICATION_ENDPOINTS.TRAINING_LISTING
                    ? 'active'
                    : ''
                }`}
                href={APPLICATION_ENDPOINTS.TRAINING_LISTING}
              >
                <CustomImage
                  noPlaceholder={true}
                  src={TRAINING}
                  alt="Training"
                  width={16}
                  height={16}
                />
                Trainings
              </Link>
            </Nav.Item>
            <Nav.Item as="li">
              <Link
                className={`nav-link ${
                  pathname === APPLICATION_ENDPOINTS.PARTNER ? 'active' : ''
                }`}
                href={APPLICATION_ENDPOINTS.PARTNER}
              >
                <CustomImage
                  noPlaceholder={true}
                  src={PARTNER}
                  alt="PARTNER"
                  width={16}
                  height={16}
                />
                Partner with Us
              </Link>
            </Nav.Item>
            <Nav.Item as="li">
              <Link
                className={`nav-link ${
                  pathname === APPLICATION_ENDPOINTS.CONCIERGE ? 'active' : ''
                }`}
                href={APPLICATION_ENDPOINTS.CONCIERGE}
              >
                <CustomImage
                  noPlaceholder={true}
                  src={WIDGET}
                  alt="WIDGET"
                  width={16}
                  height={16}
                />
                Concierge
              </Link>
            </Nav.Item>
            <Nav.Item as="li">
              <Link
                className={`nav-link ${
                  pathname === APPLICATION_ENDPOINTS.EXPLORE ? 'active' : ''
                }`}
                href={APPLICATION_ENDPOINTS.EXPLORE}
              >
                <CustomImage
                  noPlaceholder={true}
                  src={EXPLORE}
                  alt="Explore"
                  width={16}
                  height={16}
                />
                Explore
              </Link>
            </Nav.Item>
            {/* to be added once the product back to life */}
            {/* <Nav.Item as="li">
              <Link
                className={`nav-link ${
                  pathname === APPLICATION_ENDPOINTS.PRODUCT_LISTING
                    ? 'active'
                    : ''
                }`}
                href={APPLICATION_ENDPOINTS.PRODUCT_LISTING}
              >
                <CustomImage
                  noPlaceholder={true}
                  src={WIDGET}
                  alt="WIDGET"
                  width={16}
                  height={16}
                />
                Products
              </Link>
            </Nav.Item> */}
          </Nav>
        </Container>
      </div>
    </>
  );
}
