'use client';

import AssetListingWrapper from '../AssetListingWrapper';
// import Attributes from './Attributes';
import { CompanyProfileInfoType } from 'types/vendor';
import ContactInfo from './ContactInfo';
import { RatingResponse } from '@/features/rating/types';
import { useState } from 'react';
interface CompanyDetailsProps {
  attributesList?: RatingResponse[];
  profileData: CompanyProfileInfoType;
  companySlug?: string;
}

const CompanyDetails = ({ profileData, companySlug }: CompanyDetailsProps) => {
  const [isExperience, setIsExperience] = useState<boolean>(true);
  const [isTraining, setIsTraining] = useState<boolean>(true);
  if (!profileData?.displayName) return null;

  return (
    <>
      <div className="container">
        <ContactInfo profileData={profileData} />
        {/* this will be used in future because the api is not yet ready */}
        {/* <Attributes attributesList={attributesList} /> */}
      </div>
      <div className="vendor-product-show">
        <AssetListingWrapper
          companySlug={companySlug}
          isExperience={isExperience}
          isTraining={isTraining}
          setIsExperience={setIsExperience}
          setIsTraining={setIsTraining}
        />
      </div>
      {/* this will be used in future */}
      {/* <div className="container">
        <AlternateDetailsWrapper
          address={profileData.companyAddresses}
          contacts={profileData.companyContacts}
        />
      </div> */}
    </>
  );
};

export default CompanyDetails;
