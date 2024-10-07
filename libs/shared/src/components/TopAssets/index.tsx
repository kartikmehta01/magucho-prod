'use client';

import { Container, Row } from '@/React-Bootstrap';

import { ARROWRIGHT } from '@/assets/images';
import { AssestTypes } from '@/types';
import { BGTILE } from '@/assets/images';
import CustomImage from 'elements/ImageWithPlaceholder';
import Link from 'next/link';
import { memo } from 'react';

type TopAssetsProps = {
  title: string;
  btnText: string;
  typeOfAssets: AssestTypes;
  children: React.ReactNode;
  className?: string;
  isDataAvailable?: boolean;
  filterForViewAll?: string;
};

const TopAssets = ({
  typeOfAssets,
  btnText,
  title,
  isDataAvailable = false,
  children,
  className,
  filterForViewAll = '',
}: TopAssetsProps) => {
  return isDataAvailable ? (
    <section className={className ?? 'product'}>
      <Container>
        <div className="header-with-btn">
          <h3 className="section-title">{title}</h3>
          <Link
            href={`/listing/${typeOfAssets}${filterForViewAll}`}
            type="button"
            className="btn-view"
          >
            {btnText}
            <CustomImage
              noPlaceholder={true}
              src={ARROWRIGHT}
              alt="Arrow"
              width={11}
              height={11}
            />
          </Link>
        </div>
        <div className="overflow-container">
          <Row>{children}</Row>
        </div>
      </Container>
      <CustomImage
        src={BGTILE}
        alt="Tile"
        width={618}
        height={245}
        className="bg-tile"
      />
    </section>
  ) : (
    <Container>
      <section className={className ?? 'product'}>
        <div className="overflow-container">
          <Row>{children}</Row>
        </div>
      </section>
    </Container>
  );
};

export default memo(TopAssets);
