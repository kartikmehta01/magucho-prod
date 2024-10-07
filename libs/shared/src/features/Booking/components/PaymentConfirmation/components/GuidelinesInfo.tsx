import { APPLICATION_ENDPOINTS } from '@/constants';
import Link from 'next/link';

const GuidelinesInfo = ({ child }: { child: React.ReactNode }) => {
  return (
    <section className="option-section">
      <p className="agree-text">
        I agree to the{' '}
        <Link
          href={APPLICATION_ENDPOINTS.TERMS_CONDITION}
          target="_blank"
          title="Terms of Service"
        >
          Terms & Conditions
        </Link>
        ,{' '}
        <Link
          href={APPLICATION_ENDPOINTS.REFUND_POLICY}
          target="_blank"
          title="Payments Terms of Service"
        >
          Cancellation & Refund Policy
        </Link>{' '}
        and I acknowledge the{' '}
        <Link
          href={APPLICATION_ENDPOINTS.PRIVACY_POLICY}
          target="_blank"
          title="Privacy Policy"
        >
          Privacy Policy
        </Link>
        .
      </p>
      {child}
    </section>
  );
};

export default GuidelinesInfo;
