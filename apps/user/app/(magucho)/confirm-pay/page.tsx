import type { Metadata } from 'next';
import PaymentConfirmation from '@/features/Booking/components/PaymentConfirmation';
import 'assets/style/styles';

export const metadata: Metadata = {
  title: 'Payment | Magucho',
  description: 'Confirmation page for payment',
};

export default function ConfirmAndPay() {
  return (
    <div className="main-container full-page-height">
      <div className="pay-page">
        <PaymentConfirmation />
      </div>
    </div>
  );
}
