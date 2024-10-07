import 'assets/style/styles';

import type { Metadata } from 'next';
import ProductListing from '@/features/product/components/ProductListing';

export const metadata: Metadata = {
  title: 'Product Listing',
  description: 'Magucho',
};

export default function ListingPage() {
  return <ProductListing />;
}
