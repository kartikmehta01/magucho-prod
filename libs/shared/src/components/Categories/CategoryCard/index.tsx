'use client';

import { Card, Col } from '@/React-Bootstrap';

import { APPLICATION_ENDPOINTS } from 'constants/endpoints';
import CustomImage from 'elements/ImageWithPlaceholder';
import Link from 'next/link';
import { StaticImport } from '@/types';
import { memo } from 'react';

export type CategoryCardProps = {
  image: string | StaticImport | null;
  title: string;
  slug: string;
  description: string;
};

const CategoryCard = ({
  title,
  description,
  slug,
  image,
}: CategoryCardProps) => {
  return (
    <Col xs={6} lg={3} className="cat-card-outer cat-margin">
      <Link
        href={APPLICATION_ENDPOINTS.CATAGORY_DETAILS.replace(':slug', slug)}
        className="listing-card"
      >
        <Card 
          className="c-pointer" 
          style={{ 
            boxShadow: '0 0 1px 2px rgba(6, 6, 6, 0.15)',
            borderRadius: '30px',
            border: 'none',
            overflow: 'hidden'
          }}
        >
          <CustomImage src={image ?? ''} alt={title} width={262} height={340} />
          <div className="overlay-outer">
            <Card.ImgOverlay>
              <Card.Title>{title}</Card.Title>
              <Card.Text>{description}</Card.Text>
            </Card.ImgOverlay>
          </div>
        </Card>
      </Link>
    </Col>
  );
};

export default memo(CategoryCard);
