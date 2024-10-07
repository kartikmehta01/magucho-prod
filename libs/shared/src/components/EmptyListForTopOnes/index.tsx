'use client';

import { Container } from '@/React-Bootstrap';
import { memo } from 'react';
import EmptyList from '../EmptyList';

const EmptyListForTopOnes = ({ name }: { name: string }) => {
  return (
    <section className="product">
      <Container>
        <div className="header-with-btn">
          <h3 className="section-title">{name}</h3>
        </div>
        <div className="overflow-container">
          <EmptyList listName={name} />
        </div>
      </Container>
    </section>
  );
};

export default memo(EmptyListForTopOnes);
