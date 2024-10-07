import 'assets/style/styles';

import type { Metadata } from 'next';
import UserLandingPage from '@/View/UserLandingPage';

export const metadata: Metadata = {
  title: 'Home | Magucho',
  description: 'Magucho is a sharing platform!',
};

const Home = () => <UserLandingPage />;
export default Home;
