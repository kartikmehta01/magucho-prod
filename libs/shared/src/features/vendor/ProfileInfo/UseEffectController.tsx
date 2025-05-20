import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { getAppCookie } from 'lib/helper/session.helper';
import {
  CompanyType,
  TypeOfOgranisation,
  VendorDetails,
} from '@/features/VendorCreation/types';
import { RequestManagementStatus } from '@/features/admin/types';
import { VENDOR_ENDPOINTS } from 'constants/endpoints';
import { CookieValueTypes, getCookie } from 'cookies-next';
import { Steps } from './types';
import { setPageLoader } from '@/segments/loading.Slice';

export const UseEffectController = (
  vendorId: string | CookieValueTypes,
  activeStep: string,
  setVendorId: React.Dispatch<React.SetStateAction<CookieValueTypes | string>>,
  getRequests: any,
  response: any,
  getCompanyDetailsById: any,
  responseCompany: any,
  setTypeOfOrganisation: React.Dispatch<
    React.SetStateAction<TypeOfOgranisation>
  >,
  setActiveStep: React.Dispatch<React.SetStateAction<string | undefined>>,
  setCompanyId: React.Dispatch<React.SetStateAction<string | undefined>>,
  setCompanyDetails: React.Dispatch<
    React.SetStateAction<CompanyType | undefined>
  >,
  setVendorDetails: React.Dispatch<
    React.SetStateAction<VendorDetails | undefined>
  >,
  setRefetch: (val: boolean) => void,
  refetch: boolean,
  pagePath: string,
  router: any, // Replace with the actual type
  typeofOrganisation: TypeOfOgranisation,
  showToast: (message: string, type: string) => void,
) => {
  const searchParams = useSearchParams();

  useEffect(() => {
    if (vendorId) {
      getRequests({ id: vendorId });
    } else if (getAppCookie('authOptions:companyId')) {
      getCompanyDetailsById({ id: getAppCookie('authOptions:companyId') });
      setPageLoader(true);
    }
  }, [vendorId]);

  useEffect(() => {
    if (refetch) {
      getRequests({ id: vendorId });
      setPageLoader(true);
      setRefetch(false);
    }
  }, [refetch]);

  useEffect(() => {
    if (response.isSuccess) {
      setPageLoader(false);
      setCompanyId(response?.data?.data?.company?.id);
      setCompanyDetails(response.data?.data?.company);
      setTypeOfOrganisation(response.data?.data?.organizationType);
      setVendorDetails(response.data?.data?.vendor);
    }

    if (response.isError) {
      if ('data' in response.error) {
        showToast(response.error?.data?.message, 'error');
        router.back();
      }
      setPageLoader(false);
    }
  }, [response]);

  useEffect(() => {
    if (responseCompany.isSuccess) {
      setCompanyId(responseCompany.data?.data?.id);
      setTypeOfOrganisation(responseCompany.data?.data?.organizationType);
    }
    if (responseCompany.isError) {
      if ('data' in responseCompany.error) {
        showToast(responseCompany.error?.data?.message, 'error');
        router.back();
      }
    }
  }, [responseCompany]);

  useEffect(() => {
    if (
      response?.data?.data?.status === RequestManagementStatus.SUBMITTED ||
      response?.data?.data?.status === RequestManagementStatus.APPROVED
    ) {
      const url =
        VENDOR_ENDPOINTS.PROFILE_SUBMITTED_DETAILS +
        '?requestId=' +
        response?.data?.data?.id;
      router.push(url);
    }
  }, [response]);

  useEffect(() => {
    const step = searchParams?.get('step');
    const vendorId = getCookie('requestId') as string;
    const activeTypeOfOrganisation = searchParams?.get('typeofOrganisation');
    if (step) {
      setActiveStep(step);
    }
    if (vendorId) {
      setVendorId(vendorId);
    }
    if (activeTypeOfOrganisation) {
      setTypeOfOrganisation(activeTypeOfOrganisation as TypeOfOgranisation);
    }
  }, [searchParams]);

  useEffect(() => {
    const step = searchParams?.get('step');
    if (step !== null) {
      setActiveStep(step);
    } else {
      setActiveStep(Steps.step1);
    }
  }, []);

  useEffect(() => {
    let currentPath = pagePath + '?step=' + activeStep;

    if (vendorId) {
      currentPath = currentPath + '&vendorId=' + vendorId;
    }
    if (typeofOrganisation) {
      currentPath = currentPath + '&typeofOrganisation=' + typeofOrganisation;
    }
    router.push(currentPath);
  }, [activeStep, pagePath, vendorId, router, typeofOrganisation]);

  useEffect(() => {
    if (activeStep === Steps.step3) {
      getRequests({ id: vendorId });
      setPageLoader(true);
    }
  }, [activeStep]);
};
