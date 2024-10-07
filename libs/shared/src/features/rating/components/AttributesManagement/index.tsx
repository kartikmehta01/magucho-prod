'use client';

import { ADMIN_ENDPOINTS } from '@/constants';
import { AssestTypes } from '@/types';
import { RatingArrtributes } from '../../types';
import RatingAttributesTable from './ratingAttributesTable';
import TabberWithTitles from '@/components/TabberWithTitles';

const tabs = [
  // this will be used in future
  // {
  //   label: 'Product',
  //   id: AssestTypes.PRODUCT,
  //   render: (): React.ReactNode => {
  //     return <RatingAttributesTable typeOfAsset={AssestTypes.PRODUCT} />;
  //   },
  // },
  {
    label: 'Experience',
    id: AssestTypes.EXPERIENCE,
    render: (): React.ReactNode => {
      return <RatingAttributesTable typeOfAsset={RatingArrtributes.EXPERIENCE} />;
    },
  },
  {
    label: 'Training',
    id: AssestTypes.TRAINING,
    render: (): React.ReactNode => {
      return <RatingAttributesTable typeOfAsset={RatingArrtributes.TRAINING} />;
    },
  },
  {
    label: 'Users',
    id: RatingArrtributes.USERS,
    render: (): React.ReactNode => {
      return <RatingAttributesTable typeOfAsset={RatingArrtributes.USERS} />;
    },
  },
];

export default function AttributeManagement() {
  return (
    <TabberWithTitles
      title="Rating Attributes"
      id="ratingManagement"
      defaultActiveKey={AssestTypes.EXPERIENCE}
      baseLink={ADMIN_ENDPOINTS.ATTRIBUTES_MANAGEMENT.HOME}
      tabs={tabs}
    />
  );
}
