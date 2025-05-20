'use client';

import { ADMIN_ENDPOINTS, APIS_ENDPOINTS } from '../../constants/endpoints';
import { CompanyType, TypeOfOgranisation, VendorDetails } from './types';
import {
  RequestManagementAction,
  RequestManagementStatus,
} from '../admin/types';
import { useCallback, useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import HandleConfirmationStatusChange from '@/components/HandleConfirmationStatusChange';
import VendorRegistrationStep1 from './steps/VendorRegistrationStep1';
import VendorRegistrationStep2 from './steps/VendorRegistrationStep2';
import VendorRegistrationStep3 from './steps/VendorRegistrationStep3';
import { VendorStatusModalData } from './constants';
import { getAppCookie } from 'lib/helper/session.helper';
import { getHeadersAndSubHeaders } from './constants/functional';
import { setPageLoader } from '@/segments/loading.Slice';
import { showToast } from '@/toast';
import { useAppDispatch } from 'hooks/storeHook';
import { useGetVendorCompanayMutation } from '@/service/vendorApiServices/vendorCompanies';
import { useGetVendorRequestDetailsMutation } from '@/service/adminApiServices/vendorOnboarding';

enum Steps {
  step1 = 'STEP1',
  step2 = 'STEP2',
  step3 = 'STEP3',
  step4 = 'STEP4',
}

export default function VendorRegistration() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pagePath = usePathname();
  const [activeStep, setActiveStep] = useState<string>(Steps.step1);
  const [companyDetails, setCompanyDetails] = useState<CompanyType>();
  const [basicRequest, setBasicRequest] = useState<CompanyType>();
  const [vendorDetails, setVendorDetails] = useState<VendorDetails>();
  const [typeofOrganisation, setTypeOfOrganisation] =
    useState<TypeOfOgranisation>();
  const [companyId, setCompanyId] = useState<string>();
  const [vendorId, setVendorId] = useState<string>();
  const [requestId, setrequestId] = useState<string>();
  const [status, setStatus] = useState<string>('');
  const [reFetch, setRefetch] = useState<boolean>(false);
  const [nextCalled, setNextCalled] = useState<boolean>(false);
  const [showConfirmationModal, setShowConfirmationModal] =
    useState<boolean>(false);
  const dispatch = useAppDispatch();

  const [getRequests, requestResponse] = useGetVendorRequestDetailsMutation();
  const [getCompanyDetailsById, responseCompany] =
    useGetVendorCompanayMutation();

  useEffect(() => {
    if (vendorId || requestId) {
      getRequests({ id: vendorId || requestId });
      setRefetch(false);
    } else if (getAppCookie('authOptions:companyId')) {
      getCompanyDetailsById({ id: getAppCookie('authOptions:companyId') });
      dispatch(setPageLoader(true));
    }
  }, [vendorId, requestId]);

  useEffect(() => {
    if (reFetch && (vendorId || requestId)) {
      getRequests({ id: vendorId || requestId });
      setRefetch(false);
    }
  }, [reFetch]);

  const step = searchParams?.get('step');
  const activeId = searchParams?.get('vendorId');
  const activeRequestId = searchParams?.get('requestId');
  const activeTypeOfOrganisation = searchParams?.get('typeofOrganisation');
  const statuskyc = searchParams?.get('kycstatus');
  useEffect(() => {
    if (step) {
      setActiveStep(step);
    }
    if (activeId) {
      setVendorId(activeId);
    }
    if (activeRequestId) {
      setrequestId(activeRequestId);
    }
    if (activeTypeOfOrganisation) {
      setTypeOfOrganisation(activeTypeOfOrganisation as TypeOfOgranisation);
    }
    if (statuskyc) {
      setStatus(statuskyc as string);
    }
  }, [step, activeId, activeRequestId, activeTypeOfOrganisation]);

  useEffect(() => {
    let currentPath = pagePath + '?step=' + activeStep;
    if (vendorId) {
      currentPath = currentPath + '&vendorId=' + vendorId;
    }
    if (requestId) {
      currentPath = currentPath + '&requestId=' + requestId;
    }
    if (typeofOrganisation) {
      currentPath = currentPath + '&typeofOrganisation=' + typeofOrganisation;
    }
    if (
      status === RequestManagementStatus.INVITED ||
      status === RequestManagementStatus.INVITE_ACCEPTED
    ) {
      currentPath = currentPath + '&kycstatus=' + status;
    }
    router.push(currentPath);
  }, [
    activeStep,
    pagePath,
    vendorId,
    requestId,
    typeofOrganisation,
    status,
    step,
  ]);
  useEffect(() => {
    if (requestResponse.isError) {
      if ('data' in requestResponse.error) {
        showToast(requestResponse.error?.data?.message, 'error');
        router.back();
      }
    }
    if (requestResponse.isSuccess) {
      setCompanyId(requestResponse?.data?.data?.company?.id);
      setCompanyDetails(requestResponse.data?.data?.company);
      setVendorDetails(requestResponse.data?.data?.vendor);
      setTypeOfOrganisation(requestResponse.data?.data?.organizationType);
      setStatus(requestResponse.data?.data?.status);
      if (nextCalled) {
        nextWithStatus(requestResponse.data?.data?.status);
        setNextCalled(false);
      }
      const updateResponse = { ...requestResponse?.data?.data };
      delete updateResponse.company;
      delete updateResponse.vendor;
      setBasicRequest(updateResponse);
    }
  }, [requestResponse]);

  useEffect(() => {
    if (
      requestResponse?.data?.data?.status ===
        RequestManagementStatus.SUBMITTED ||
      requestResponse?.data?.data?.status === RequestManagementStatus.APPROVED
    ) {
      const url =
        ADMIN_ENDPOINTS.VENDOR_MANAGEMENT.INFO +
        '?requestId=' +
        requestResponse?.data?.data?.id;
      router.replace(url);
    }
  }, [requestResponse, router, companyDetails, vendorDetails]);

  const Cancel = useCallback(() => {
    router.push(ADMIN_ENDPOINTS.VENDOR_MANAGEMENT.HOME);
  }, [router]);

  const redirectToHome = () => {
    router.push(ADMIN_ENDPOINTS.VENDOR_MANAGEMENT.REQUESTS);
    return;
  };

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

  const closeConfirmationModal = () => {
    setShowConfirmationModal(false);
  };

  const nextWithRefetch = (withRefetch: boolean) => {
    setNextCalled(true);
    if (withRefetch) {
      setRefetch(true);
      return;
    }
    nextWithStatus(status);
  };

  const nextWithStatus = (status: string) => {
    if (activeStep === Steps.step1) {
      if (
        status === RequestManagementStatus.INVITE_READY &&
        typeofOrganisation === TypeOfOgranisation.INDIVIDUAL
      ) {
        setShowConfirmationModal && setShowConfirmationModal(true);
        return;
      }
      (status === RequestManagementStatus.INVITED ||
        status === RequestManagementStatus.INVITE_ACCEPTED) &&
      typeofOrganisation === TypeOfOgranisation.INDIVIDUAL
        ? setActiveStep(Steps.step3)
        : setActiveStep(Steps.step2);
    } else if (activeStep === Steps.step2) {
      if (status === RequestManagementStatus.INVITE_READY) {
        setShowConfirmationModal && setShowConfirmationModal(true);
        return;
      }
      setActiveStep(Steps.step3);
    }
  };

  return (
    <div className="registration-form">
      <div className="top-content">
        <h4 className="page-title">
          {getHeadersAndSubHeaders(activeStep)?.header}
        </h4>
        <p>{getHeadersAndSubHeaders(activeStep)?.subHeader}</p>
      </div>
      {activeStep === Steps.step1 && (
        <VendorRegistrationStep1
          cancle={Cancel}
          setRefetch={setRefetch}
          next={nextWithRefetch}
          typeofOrganisation={typeofOrganisation}
          setShowConfirmationModal={
            typeofOrganisation === TypeOfOgranisation.INDIVIDUAL
              ? setShowConfirmationModal
              : undefined
          }
          isVendorFilledInfo={companyDetails?.description ? true : false}
          description={companyDetails?.description || basicRequest?.description}
          setOrgType={setTypeOfOrganisation}
          companyId={companyId}
          setCompanyId={setCompanyId}
          companyDetails={companyDetails || basicRequest}
          requestId={requestId}
          status={status}
          is_submit={typeofOrganisation === TypeOfOgranisation.INDIVIDUAL}
        />
      )}
      <HandleConfirmationStatusChange
        modalTitle={VendorStatusModalData.title}
        modalContent={VendorStatusModalData.content}
        showModal={showConfirmationModal}
        onYesClick={redirectToHome}
        onNoClick={redirectToHome}
        closeModal={closeConfirmationModal}
        url={`${APIS_ENDPOINTS.adminApiEndpoints.REQUESTS}/${
          vendorId || requestId
        }`}
        status={RequestManagementAction.SEND_INVITE}
      />
      {typeofOrganisation !== TypeOfOgranisation.INDIVIDUAL &&
        activeStep === Steps.step2 && (
          <VendorRegistrationStep2
            cancle={Cancel}
            vendorId={vendorId}
            companyId={companyId}
            setRefetch={setRefetch}
            setShowConfirmationModal={setShowConfirmationModal}
            requestId={requestId}
            vendorDetails={vendorDetails}
            is_submit={true}
            next={nextWithRefetch}
            pre={() => setActiveStep(Steps.step1)}
            companyDetails={companyDetails}
            status={status}
          />
        )}
      {activeStep === Steps.step3 && (
        <VendorRegistrationStep3
          cancle={Cancel}
          companyId={companyId}
          companyDetails={companyDetails}
          pre={() => {
            typeofOrganisation === TypeOfOgranisation.INDIVIDUAL
              ? setActiveStep(Steps.step1)
              : setActiveStep(Steps.step2);
          }}
          setRefetch={setRefetch}
          setShowConfirmationModal={setShowConfirmationModal}
          status={status}
        />
      )}
    </div>
  );
}
