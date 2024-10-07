'use client';

import ExperienceListing from '@/features/experience/components/ExperienceListing';
import withListingLayoutFilter from '@/components/AsssetListingLayout/withListingLayoutFilter';

const ParentLayer = () => <ExperienceListing />;

export default withListingLayoutFilter(ParentLayer);
