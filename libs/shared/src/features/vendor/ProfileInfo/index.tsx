'use client';
import 'assets/style/vendor-styles';
import {
  CompanyType,
  TypeOfOgranisation,
  VendorDetails,
} from '@/features/VendorCreation/types';
import { CookieValueTypes } from 'cookies-next';
import { useCallback, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { RequestManagementStatus } from '@/features/admin/types';
import { VENDOR_ENDPOINTS } from '../../../constants/endpoints';
import { showToast } from '@/toast';
import { useAppSelector } from 'hooks/storeHook';
import { useGetVendorCompanayMutation } from '@/service/vendorApiServices/vendorCompanies';
import { useGetVendorRequestDetailsMutation } from '@/service/adminApiServices/vendorOnboarding';
import StepRenderer from './steps';
import { UseEffectController } from './UseEffectController';
import LoadingSpinner from '@/components/LoadingSpinner';
import { getHeadersAndSubHeaders } from '@/features/VendorCreation/constants/functional';

export default function ProfileInfoSteps() {
  const [activeStep, setActiveStep] = useState<string>();
  const [vendorId, setVendorId] = useState<CookieValueTypes | string>();
  const [companyId, setCompanyId] = useState<string>();
  const [companyDetails, setCompanyDetails] = useState<CompanyType>();
  const [typeofOrganisation, setTypeOfOrganisation] =
    useState<TypeOfOgranisation>(TypeOfOgranisation.INDIVIDUAL);
  const [vendorDetails, setVendorDetails] = useState<VendorDetails>();
  const router = useRouter();
  let pagePath = usePathname();
  if (pagePath === '/' || !pagePath.includes(VENDOR_ENDPOINTS.PROFILEINFO)) {
    pagePath = VENDOR_ENDPOINTS.PROFILEINFO;
  }
  const [refetch, setRefetch] = useState<boolean>(false);
  const [getRequests, response] = useGetVendorRequestDetailsMutation();
  const [getCompanyDetailsById, responseCompany] =
    useGetVendorCompanayMutation();

  UseEffectController(
    vendorId,
    activeStep as string,
    setVendorId,
    getRequests,
    response,
    getCompanyDetailsById,
    responseCompany,
    setTypeOfOrganisation,
    setActiveStep,
    setCompanyId,
    setCompanyDetails,
    setVendorDetails,
    setRefetch,
    refetch,
    pagePath,
    router,
    typeofOrganisation,
    showToast,
  );
  const { vendorStatus } = useAppSelector((state) => state.VendorSlice);
  const Cancel = useCallback(() => {
    router.push(VENDOR_ENDPOINTS.ASSET_MANAGMENT.HOME);
  }, [router]);
  if (response.isLoading || responseCompany.isLoading) {
    return <LoadingSpinner extraClass="listing-spinner" />;
  }
  return (
    <div className="registration-form Verification-form">
      <div className="top-content">
        <h4 className="page-title">
          {getHeadersAndSubHeaders(activeStep ?? '')?.header}
        </h4>
        <p>{getHeadersAndSubHeaders(activeStep ?? '')?.subHeader}</p>
        {vendorStatus === RequestManagementStatus.SUBMITTED ? (
          <p className="text-danger mt-2">
            Your Profile is under review, please contact admin or wait for
            profile to get approved!
          </p>
        ) : null}
      </div>
      <StepRenderer
        vendorId={vendorId}
        companyId={companyId}
        setRefetch={setRefetch}
        companyDetails={companyDetails}
        vendorDetails={vendorDetails}
        cancle={Cancel}
        activeStep={activeStep}
        typeofOrganisation={typeofOrganisation}
        setActiveStep={setActiveStep}
      />
    </div>
  );
}
