import 'assets/style/styles';

import type { Metadata } from 'next';
import Wishlist from '@/features/wishlist';

export const metadata: Metadata = {
  title: 'Wishlist',
  description: 'Magucho',
};

const WishListPage = () => {
  return <Wishlist />;
};

export default WishListPage;
