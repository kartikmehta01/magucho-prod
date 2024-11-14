import 'assets/style/styles';

import FaqList from '@/components/FaqList';
import HelpSupportBody from '@/components/HelpSupportBody';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "FAQ's || Magucho",
  description: 'Magucho',
};

export default function FaqsPage() {
  return (
    <HelpSupportBody header="FAQ’s">
      <FaqList />
    </HelpSupportBody>
  );
}
