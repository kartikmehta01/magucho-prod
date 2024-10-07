'use client';

import { useSearchParams } from 'next/navigation';
import HeroSectionForm from './components/HeroSectionForm';
import { useEffect } from 'react';
import { useGetHeroSectionsDetailsMutation } from '@/service/adminApiServices/heroSectionManagement';
import LoadingSpinner from '@/components/LoadingSpinner';

const HeroSectionDetails = () => {
  const params = useSearchParams();
  const id = params.get('id');
  const [getHeroSectionDetails, response] = useGetHeroSectionsDetailsMutation();
  useEffect(() => {
    if (id) {
      getHeroSectionDetails(id);
    }
  }, [params]);

  return response?.isLoading ? (
    <LoadingSpinner extraClass="listing-spinner" />
  ) : (
    <HeroSectionForm item={response?.data?.data} />
  );
};

export default HeroSectionDetails;
