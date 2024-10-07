import { Dispatch, SetStateAction, useEffect } from 'react';

import EmptyList from '../EmptyList';
import ExperienceListing from '../../features/experience/components/ExperienceListing';
import LoadingSpinner from '../LoadingSpinner';
import TrainingListing from '../../features/training/components/TrainingListing';
import { useAppSelector } from '@/hooks';

interface AssetListingWrapperProps {
  companySlug?: string;
  activeCategory?: string;
  setIsExperience: Dispatch<SetStateAction<boolean>>;
  setIsTraining: Dispatch<SetStateAction<boolean>>;
  isTraining: boolean;
  isExperience: boolean;
  customMessage?: string;
}
const AssetListingWrapper = ({
  setIsExperience,
  setIsTraining,
  isTraining,
  companySlug,
  activeCategory,
  isExperience,
  customMessage,
}: AssetListingWrapperProps) => {
  const { pageLoader } = useAppSelector((state) => state.loadingSlice);
  if (pageLoader && !(isTraining || isExperience))
    return <LoadingSpinner extraClass="listing-spinner" />;
  else if (isExperience || isTraining) {
    return (
      <>
        {isExperience && (
          <section className="p-0">
            <ExperienceListing
              isData={setIsExperience}
              topAssets={true}
              limit={4}
              companySlug={companySlug}
              showEmptyList={false}
              activeCategory={activeCategory}
            />
          </section>
        )}
        {isTraining && (
          <TrainingListing
            isData={setIsTraining}
            topAssets={true}
            showEmptyList={false}
            limit={4}
            companySlug={companySlug}
            activeCategory={activeCategory}
          />
        )}
      </>
    );
  }
  return (
    <EmptyList
      listName={`${!isExperience ? ' Experience,' : ''}${
        !isTraining ? ' Training, ' : ''
      } to show`}
      customMessage={customMessage}
      message={companySlug ? 'No Asset is created by vendor' : ''}
      subTitle={false}
    />
  );
};

export default AssetListingWrapper;
