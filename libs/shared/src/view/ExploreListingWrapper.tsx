'use client';

// eslint-disable-next-line @nx/enforce-module-boundaries
import AssetListingWrapper from '@/components/AssetListingWrapper';
import { useState } from 'react';

const ExploreListingWrapper = ({ slug }: { slug: string }) => {
  const [isExperience, setIsExperience] = useState<boolean>(true);
  const [isTraining, setIsTraining] = useState<boolean>(true);
  return (
    <div className="category-assets-listing">
      <AssetListingWrapper
        isExperience={isExperience}
        isTraining={isTraining}
        setIsExperience={setIsExperience}
        setIsTraining={setIsTraining}
        activeCategory={slug}
        customMessage="Currently, there are no assets or training resources listed under this category."
      />
    </div>
  );
};

export default ExploreListingWrapper;
