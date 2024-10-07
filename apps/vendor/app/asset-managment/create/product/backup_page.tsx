import 'assets/style/vendor-styles';

import { AssestTypes } from '@/types';
import AssetCreate from '@/features/vendor/components/AssestCreation/AssetCreate';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Product create | Magucho',
  description: 'Magucho is a sharing platform!',
};

export default function CreateProduct() {
  return <AssetCreate title="Product" typeOfAssest={AssestTypes.PRODUCT} />;
}
