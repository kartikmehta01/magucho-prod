import 'assets/style/styles';

import { FACEBOOK, INSTAGRAM, TWITTER, WHATSAPP } from '@/assets/images';
import { SUPPORT_EMAIL, SUPPORT_PHONE_NUMBER } from 'constants/config';

import { APPLICATION_ENDPOINTS } from '@/constants';
import { Container } from '@/React-Bootstrap';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import Link from 'next/link';
import LocationCard from '@/components/LocationCard';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Magucho || About Us',
  description: 'Magucho || About Us',
};

export default function AboutUs() {
  return (
    <div className="main-container about-page">
      <section className="about-hero">
        <Container>
          <h1 className="page-title">Hey there!</h1>
          <p>
            At Magucho, we&apos;re all about helping you ‘Make a Good Choice.’
            We handpick and perfect amazing experiences and trainings, ensuring
            they meet our top-notch standards. Plus, we support local vendors in
            achieving sustainability and excellence.
          </p>
          <p>Can’t wait to connect!</p>
          <p>Cheers,</p>
          <p>The Magucho Team</p>
          <Link
            href={APPLICATION_ENDPOINTS.CONTACT_US}
            className="btn btn-white btn-primary"
          >
            Contact Us
          </Link>
        </Container>
      </section>
      <section className="common-about-section">
        <Container>
          <h2 className="section-title">Why Magucho?</h2>
          <ul>
            <li>
              <strong>Curated Experiences & Trainings:</strong> Handpicked for
              quality.
            </li>
            <li>
              <strong>Expert Mentors:</strong> Certified and highly trained.
            </li>
            <li>
              <strong>Trusted Partnerships:</strong> Endorsed by top brands.
            </li>
            <li>
              <strong>Flexible Rescheduling:</strong> Adapt to your schedule.
            </li>
            <li className="mb-0">
              <strong>Connect & Network:</strong> Meet like-minded individuals
              and create lasting memories.
            </li>
          </ul>
        </Container>
      </section>
      <section className="common-about-section bg-lite">
        <Container>
          <h2 className="section-title">Experience Provider, or Aggregator?</h2>
          <p>
            Join Magucho today and showcase your activities to a diverse and
            expanding audience. Leverage our management tools and insights to
            grow your business. We’ll help you deliver top-notch services and
            create unforgettable experiences for participants and communities.
          </p>
          <Link
            href={APPLICATION_ENDPOINTS.PARTNER}
            className="btn btn-primary"
          >
            Get Started
          </Link>
        </Container>
      </section>
      <section className="common-about-section bg-black text-white">
        <Container>
          <h2 className="section-title">Training Provider?</h2>
          <p>
            Showcase your training programs on Magucho and reach a wide
            audience. List your services to engage with our growing community.
            We help ensure high-quality delivery and offer brand partnership
            opportunities where applicable.
          </p>
          <Link
            href={APPLICATION_ENDPOINTS.PARTNER}
            className="btn btn-white btn-primary"
          >
            Get Started
          </Link>
        </Container>
      </section>
      <section className="about-us-contact bg-lite">
        <div className="map-block">
          <LocationCard
            location={{
              name: 'Magucho',
              lat: 28.2085525,
              long: 77.0598947,
            }}
            isMap={true}
            isFullText={false}
          />
        </div>
        <div className="contact-block">
          <h2 className="section-title">Contact us</h2>
          <p>
            Address: Ground Floor, Plot 70, Rozka Meo Industrial Area, Gurgaon
            HARYANA 122103
          </p>
          <p>
            Phone number:{' '}
            <Link
              href={`tel:${SUPPORT_PHONE_NUMBER}`}
              target="_blank"
              title="Call us"
            >
              {SUPPORT_PHONE_NUMBER}
            </Link>
          </p>
          <p className="more-margin">
            Email:{' '}
            <Link
              href={`mailto:${SUPPORT_EMAIL}`}
              target="_blank"
              title="Email us"
            >
              {SUPPORT_EMAIL}
            </Link>
          </p>
          <h2 className="section-title">Stay connected</h2>
          <div className="bottom-link">
            <Link
              href="https://www.instagram.com/letsmagucho/"
              title="Instagram"
              target="_blank"
            >
              <ImageWithPlaceholder
                src={INSTAGRAM}
                alt="Instagram"
                width={49}
                height={49}
              />
            </Link>
            <Link
              href="https://wa.link/2nx5ww"
              title="What's app"
              target="_blank"
            >
              <ImageWithPlaceholder
                src={WHATSAPP}
                alt="What's app"
                width={49}
                height={49}
              />
            </Link>
            <Link
              href="https://www.facebook.com/LetsMagucho"
              target="_blank"
              title="Facebook"
            >
              <ImageWithPlaceholder
                src={FACEBOOK}
                alt="Facebook"
                width={49}
                height={49}
              />
            </Link>
            <Link
              href={'https://twitter.com/LetsMagucho'}
              target="_blank"
              title="Twitter"
            >
              <ImageWithPlaceholder
                src={TWITTER}
                alt="Twitter"
                width={49}
                height={49}
                className="border-radius-50"
              />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
