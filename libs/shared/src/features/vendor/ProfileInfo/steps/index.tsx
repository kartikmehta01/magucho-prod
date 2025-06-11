// StepRenderer.tsx
import React, { memo } from 'react';

import {
  CompanyType,
  TypeOfOgranisation,
  VendorDetails,
} from '@/features/VendorCreation/types';
import ProfileInfoStep1 from './ProfileInfoStep1';
import ProfileInfoStep2 from './ProfileInfoStep2';
import { Steps } from '../types';
import { CookieValueTypes } from 'cookies-next';
import { ProfileInfoStep3 } from './ProfileInfoStep3';

interface StepRendererProps {
  activeStep?: string;
  typeofOrganisation?: TypeOfOgranisation;
  vendorId?: string | CookieValueTypes;
  companyId?: string;
  setRefetch: (val: boolean) => void;
  companyDetails?: CompanyType;
  vendorDetails?: VendorDetails;
  cancle: () => void;
  setActiveStep: React.Dispatch<React.SetStateAction<string | undefined>>;
}

const StepRenderer: React.FC<StepRendererProps> = memo(
  ({
    activeStep,
    typeofOrganisation,
    vendorId,
    companyId,
    setRefetch,
    companyDetails,
    vendorDetails,
    cancle,
    setActiveStep,
  }) => {
    switch (activeStep) {
      case Steps.step1:
        return (
          <ProfileInfoStep1
            typeofOrganisation={typeofOrganisation}
            next={() =>
              typeofOrganisation === TypeOfOgranisation.INDIVIDUAL
                ? setActiveStep(Steps.step3)
                : setActiveStep(Steps.step2)
            }
            vendorId={vendorId}
            companyId={companyId}
            setRefetch={setRefetch}
            companyDetails={companyDetails}
            vendorDetails={vendorDetails}
            cancle={cancle}
          />
        );
      case Steps.step2:
        if (typeofOrganisation !== TypeOfOgranisation.INDIVIDUAL) {
          return (
            <ProfileInfoStep2
              vendorId={vendorId}
              companyId={companyId}
              setRefetch={setRefetch}
              companyDetails={companyDetails}
              vendorDetails={vendorDetails}
              cancle={cancle}
              is_submit={true}
              next={() => setActiveStep(Steps.step3)}
              pre={() => setActiveStep(Steps.step1)}
            />
          );
        }
        break;
      case Steps.step3:
        return (
          <ProfileInfoStep3
            vendorId={vendorId}
            companyId={companyId}
            setRefetch={setRefetch}
            companyDetails={companyDetails}
            vendorDetails={vendorDetails}
            cancle={cancle}
            pre={() => setActiveStep(Steps.step2)}
          />
        );
      default:
        return null;
    }
  },
);

export default StepRenderer;
