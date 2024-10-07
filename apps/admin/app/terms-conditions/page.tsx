import type { Metadata } from 'next';
import VendorTerm from '@/View/VendorTerms&Conditions';

export const metadata: Metadata = {
  title: 'Terms & conditions || Magucho',
  description: 'Magucho',
};
export default function TermsAndConditions() {
  return <VendorTerm />;
}
