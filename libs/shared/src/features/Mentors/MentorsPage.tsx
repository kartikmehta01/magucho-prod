'use client';

import MentorsList from './components/MentorsList';
import TabberWithTitles from '../../components/TabberWithTitles';
import { VENDOR_ENDPOINTS } from '../../constants/endpoints';

export enum MentorsManagementTabs {
  mentors = 'MENTORS',
}

const tabs = [
  {
    label: 'Mentors',
    id: MentorsManagementTabs.mentors,
    render: (): React.ReactNode => {
      return <MentorsList />;
    },
  },
];

export default function MentorsManagement() {
  return (
    <TabberWithTitles
      title="Mentors"
      id="mentors"
      defaultActiveKey={MentorsManagementTabs.mentors}
      baseLink={VENDOR_ENDPOINTS.MENTORS.HOME}
      tabs={tabs}
    />
  );
} 