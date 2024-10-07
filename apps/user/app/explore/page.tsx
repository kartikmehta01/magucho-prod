import AllCategories from '@/View/ExploreCategory';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Magucho || Category',
  description: 'Magucho || Category',
};

const Explore = () => {
  return <AllCategories />;
};

export default Explore;
