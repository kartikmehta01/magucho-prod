import 'assets/style/styles';

import HelpSupportBody from '@/components/HelpSupportBody';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Refund policy || Magucho',
  description: 'Magucho',
};

export default function CancellationAndRefundPolicy() {
  return (
    <HelpSupportBody header="Cancellation & Refund Policy">
      <ul>
        <li>
          At Magucho, we are committed to transparency. Our cancellation and
          refund policies are clearly outlined alongside the details of each
          service provided by our partner vendors. We strongly recommend that
          you review these policies thoroughly before making a booking.
        </li>
        <li>
          Each experience or training session is unique, so we equip our vendors
          with the tools to customize their policies prior to posting their
          services. Once a service is posted, the vendor is required to adhere
          to the established policy.
        </li>
        <li>
          We strive to ensure all services meet high standards, but if you are
          not satisfied, we encourage you to voice your concerns directly with
          the vendor. Additionally, you can provide feedback through the Magucho
          portal, helping us maintain and improve the quality of our offerings.
        </li>
      </ul>
    </HelpSupportBody>
  );
}
