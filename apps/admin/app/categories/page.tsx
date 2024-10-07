import 'assets/style/vendor-styles';

import CategoryTable from '@/features/admin/components/category/categoryTable';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Categories Dashboard || Magucho',
  description: 'Magucho',
};

export default async function CategoryPage() {
  return <CategoryTable />;
}
