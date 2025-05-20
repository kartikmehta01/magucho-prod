'use client';

import {
  EMAILNEW,
  FACEBOOKNEW,
  INSTAGRAMNEW,
  LOGOBLACKNEW,
  PHONENEW,
  TWITTERNEW,
  WHATSAPPNEW,
} from '@/assets/images';
import { SUPPORT_EMAIL, SUPPORT_PHONE_NUMBER } from 'constants/config';
import { memo, useEffect, useState } from 'react';

import { APPLICATION_ENDPOINTS } from 'constants/endpoints';
import { Container } from '@/React-Bootstrap';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import Link from 'next/link';
import { USER_FOOTER_LINKS } from 'constants/static';
import { getFooterClassForSorts } from 'lib/helper/functional';
import { usePathname } from 'next/navigation';

const Footer = () => {
  const [isBlack, setIsBlack] = useState<boolean>(true);
  const path = usePathname();

  useEffect(() => {
    if (
      path === APPLICATION_ENDPOINTS.PARTNER ||
      path === APPLICATION_ENDPOINTS.CONCIERGE
    ) {
      setIsBlack(false);
    } else {
      setIsBlack(true);
    }
  }, [path]);
  return (
    // put "black-footer" class when detail  pages are active
    <footer
      className={`footer ${
        isBlack ? 'black-footer' : ''
      } ${getFooterClassForSorts(path || "")}`}
    >
      <Container>
        {USER_FOOTER_LINKS.map((item) => (
          <ul className="footer-link" key={item.key}>
            <li>{item.key}</li>
            {item.values.map((nestedItem) => (
              <li key={nestedItem.path}>
                <Link href={nestedItem.path} title={nestedItem.label}>
                  {nestedItem.label}
                </Link>
              </li>
            ))}
          </ul>
        ))}
        <div className="contact-section">
          <div className="box-header">Get in touch</div>
          <div className="icon-with-text">
            <ImageWithPlaceholder
              src={PHONENEW}
              alt="Phone"
              width={16}
              height={16}
            />
            <Link
              href={`tel:${SUPPORT_PHONE_NUMBER}`}
              target="_blank"
              title="Call us"
            >
              {SUPPORT_PHONE_NUMBER}
            </Link>
          </div>
          <div className="icon-with-text">
            <ImageWithPlaceholder
              src={EMAILNEW}
              alt="Email"
              width={16}
              height={16}
            />
            <Link
              href={`mailto:${SUPPORT_EMAIL}`}
              target="_blank"
              title="Email us"
            >
              {SUPPORT_EMAIL}
            </Link>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="brand-logo">
            <ImageWithPlaceholder
              src={LOGOBLACKNEW}
              alt="Logo"
              width={160}
              height={30}
            />
          </div>
          <p className="copy-text">
            Copyright © {new Date().getFullYear()} We Can Share It Technology and Services Private Limited. All rights reserved.
            <br />
            Magucho is a product of We Can Share It Technology and Services Private Limited
            <Link href="/sitemap.xml" title="Sitemap">
              {' | '}
              Sitemap
            </Link>
          </p>
          <div className="social-box">
            <div className="text d-none d-md-block">Follow us on</div>
            <div className="bottom-link">
              <Link
                href="https://www.instagram.com/letsmagucho/"
                title="Instagram"
                target="_blank"
              >
                <ImageWithPlaceholder
                  src={INSTAGRAMNEW}
                  alt="Instagram"
                  width={28}
                  height={28}
                />
              </Link>
              <Link
                href="https://wa.link/2nx5ww"
                title="What's app"
                target="_blank"
              >
                <ImageWithPlaceholder
                  src={WHATSAPPNEW}
                  alt="What's app"
                  width={28}
                  height={28}
                />
              </Link>
              <Link
                href="https://www.facebook.com/LetsMagucho"
                target="_blank"
                title="Facebook"
              >
                <ImageWithPlaceholder
                  src={FACEBOOKNEW}
                  alt="Facebook"
                  width={28}
                  height={28}
                />
              </Link>
              <Link
                href={'https://twitter.com/LetsMagucho'}
                target="_blank"
                title="Twitter"
              >
                <ImageWithPlaceholder
                  src={TWITTERNEW}
                  alt="Twitter"
                  width={28}
                  height={28}
                  className="border-radius-50"
                />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default memo(Footer);
