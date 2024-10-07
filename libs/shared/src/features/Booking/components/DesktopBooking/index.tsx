import { Container } from '@/React-Bootstrap';
import React from 'react';

const DesktopBooking = ({
  children,
  filters,
}: {
  children: React.ReactNode;
  filters: React.ReactNode;
}) => {
  return (
    <div className="product-filter-container">
      <section className="filter-section with-title">
        <Container>
          <div className="filter-main-container">
            <div className="desktop-filters align-items-start">
              <div className="filter-container booking-filter-container">
                <div className="filter-heading-box">
                  <h4 className="filter-title">Filters</h4>
                </div>
                {filters}
              </div>
            </div>
            <div className="product-card-container">
              <div className="pb-5">{children}</div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default DesktopBooking;
