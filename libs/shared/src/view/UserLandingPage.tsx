import '../assets/style/styles';

// import ClientTestimonials from '../components/ClientTestimonials';
import ExperienceListing from '../features/experience/components/ExperienceListing';
import HomeBannerSlider from '../components/Home/HeroSection/HomeBannerSlider';
import PartnerWithUsSection from '../components/Home/PartnerWithUsSection';
import PastAssetListing from '../components/PastAsset/TopPasstAsset';
import dynamic from 'next/dynamic';
import { topCategoryTitle } from '../constants/static';

const HowItWorks = dynamic(() => import('../components/Home/HowItWorks'));
const Category = dynamic(() => import('../components/Categories'));
const TrainingListing = dynamic(
  () => import('../features/training/components/TrainingListing'),
);

const UserLandingPage = () => (
  <div className="main-container">
    <HomeBannerSlider key={'homebanner'} />
    <HowItWorks />
    <section className="top-category">
      <Category title={topCategoryTitle} limit={4} />
    </section>
    <TrainingListing smallAsset={true} limit={4} />
    <ExperienceListing upcomingAssets={true} limit={2} />
    {/* <ClientTestimonials /> */}
    <PastAssetListing title="A Glimpse Through Our <span>Past Events</span>" />
    <PartnerWithUsSection />
  </div>
);
export default UserLandingPage;
