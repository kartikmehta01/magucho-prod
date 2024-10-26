'use client';

import TrainingListing from '@/features/training/components/TrainingListing';
import withListingLayoutFilter from '@/components/AsssetListingLayout/withListingLayoutFilter';

const ParentLayer = () => <TrainingListing />;

export default withListingLayoutFilter(ParentLayer);
