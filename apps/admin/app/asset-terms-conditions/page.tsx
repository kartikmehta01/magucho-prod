import AssetTermConditions from '@/View/AssetTermConditions';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Asset Terms & conditions || Magucho',
  description: 'Magucho',
};
export default function TermsAndConditions() {
  return <AssetTermConditions />;
}
