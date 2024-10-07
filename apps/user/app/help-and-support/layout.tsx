'use client';

import { Container } from '@/React-Bootstrap';
import HelpSupportSidebar from '@/components/HelpSupportSidebar';

export default function CompanyRoot({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="main-container bg-help">
      <section className="help-section">
        <Container>
          <div className="page-title">Help & Support</div>
          <div className="help-container">
            <HelpSupportSidebar />
            {children}
          </div>
        </Container>
      </section>
    </div>
  );
}
