'use client';
import { ADMIN_ENDPOINTS } from '@/constants';
import { HeroSectionTabsType } from '@/types';
import TabberWithTitles from '@/components/TabberWithTitles';
import HeroSectionTable from './heroSectionTable';

const tabs = [
  {
    label: 'Hero Section',
    id: HeroSectionTabsType.HOME,
    render: (): React.ReactNode => {
      return <HeroSectionTable />;
    },
  },
];

export default function HeroSectionManagement() {
  return (
    <TabberWithTitles
      title=""
      id="heroSectionManagement"
      defaultActiveKey={HeroSectionTabsType.HOME}
      baseLink={ADMIN_ENDPOINTS.HERO_SECTION.HOME}
      tabs={tabs}
    />
  );
}
