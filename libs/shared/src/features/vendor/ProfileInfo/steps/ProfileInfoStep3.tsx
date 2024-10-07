import { APIS_ENDPOINTS, VENDOR_ENDPOINTS } from 'constants/endpoints';
import {
  AddressInfoMessage,
  DocumentType,
  DocumentsData,
  ErrorMessageType,
  OrganizationTypes,
  ProfileIfoStepPageProps,
} from '../types';
import { ButtonTexts, VENDOR_MODAL_CONTENT } from 'constants/static';
import { Container, Form } from '@/React-Bootstrap';
import {
  kycManagementApi,
  useGetDocumentsQuery,
} from '@/service/vendorApiServices/kycManagement';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';
import { useCallback, useEffect, useState } from 'react';

import AddressVerificationSection from './StepsHelper/Sections/AddressVerificationSection';
import ConfirmationModal from '@/components/ConfirmationModal';
import { DOCUMENTS_VERIFIED_LIST } from 'constants/queryKey';
import ErrorRenderer from './StepsHelper/Renderers/ErrorRenderer';
import IdentityVerificationSection from './StepsHelper/Sections/IdentityVerificationSection';
import Link from 'next/link';
import LoadingSpinner from '@/components/LoadingSpinner';
import { OptionsProps } from '@/elements/Select';
import { PROFILE_INFO_STEP_3 } from 'constants/vendor.validations';
import { ProfileInfoStepsProps } from './ProfileInfoStep1';
import { ROLES } from '@/features/authentication/types';
import { RequestManagementStatus } from '@/features/admin/types';
import StepperFooter from '@/components/StepperFooter';
import { buttonTypes } from '@/features/vendor/types';
import { setPageLoader } from '@/segments/loading.Slice';
import { setVendor } from '@/segments/vendor.Slice';
import { showToast } from '@/toast';
import { useForm } from 'react-hook-form';
import useResponse from 'hooks/useResponse';
import { useRouter } from 'next/navigation';
import { useUpdateRequestStatusMutation } from '@/service/adminApiServices/vendorManagement';
import { yupResolver } from '@hookform/resolvers/yup';

export const ProfileInfoStep3 = ({
  pre,
  IsFooterDisabled = false,
  companyDetails,
  companyId,
  vendorId,
  setRefetch,
  role,
}: ProfileInfoStepsProps) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const {
    register,
    setValue,
    getValues,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(PROFILE_INFO_STEP_3),
    shouldFocusError: true,
  });

  const [addressDocumentType, setAddressDocumentType] = useState<string>();
  const [identityDocumentType, setIdentityDocumentType] = useState<string>();
  const [isIdentityVerified, setIsIdentityVerified] = useState<boolean>(false);
  const [isAddressVerified, setIsAddressVerified] = useState<boolean>(false);
  const [isErrorExist, setIsErrorExist] = useState<boolean>(false);
  const [show, setShow] = useState<boolean>(false);
  const [errorMessage, setErrorMessages] = useState<ErrorMessageType | null>();
  const [successMessage, setSuccessMessages] =
    useState<AddressInfoMessage | null>();
  const updateErrorMesaage = useCallback((error: ErrorMessageType | null) => {
    setErrorMessages(error);
    setIsErrorExist(true);
  }, []);
  const [companyType, setCompanyType] = useState<
    OrganizationTypes | string | undefined
  >(companyDetails?.organizationType);

  useEffect(() => {
    setCompanyType(companyDetails?.organizationType);
    setIsIdentityVerified(companyDetails?.isIdentityVerified ?? false);
    setIsAddressVerified(companyDetails?.isAddressVerified ?? false);
  }, [companyDetails]);

  const [docOptionsIdentity, setDocOptionsIdentity] = useState<
    DocumentType[] | undefined
  >(undefined);
  const [docOptionsAddress, setDocOptionsAddress] = useState<
    DocumentType[] | undefined
  >(undefined);
  const { data, isLoading, isError, error } = useGetDocumentsQuery(
    {
      url: APIS_ENDPOINTS.kyc.DOCUMENTS,
      companyId,
    },
    {
      skip: companyId && role !== ROLES.admin ? false : true,
    },
  );
  const [updateRequest, UpdateRequestResponse] =
    useUpdateRequestStatusMutation();
  const dispatch = useAppDispatch();
  const { pageLoader } = useAppSelector((state) => state.loadingSlice);
  const router = useRouter();
  const [changed, setChanged] = useState<boolean>(false);
  const handleSubmission = () => {
    updateRequest({
      id: vendorId,
      status: RequestManagementStatus.SUBMITTED,
    });
  };

  useEffect(() => {
    if (isErrorExist) {
      setIsErrorExist(false);
    }
  }, [
    identityDocumentType,
    addressDocumentType,
    isAddressVerified,
    isIdentityVerified,
  ]);

  const refetchVerifiedDocuments = () => {
    dispatch(kycManagementApi.util.invalidateTags([DOCUMENTS_VERIFIED_LIST]));
  };

  useEffect(() => {
    if (
      changed &&
      (companyDetails?.isIdentityVerified === false ||
        companyDetails?.isAddressVerified === false)
    ) {
      refetchVerifiedDocuments();
      setChanged(false);
    }
  }, [companyDetails, changed]);
  const handleSuccessCallBack = useCallback(() => {
    dispatch(setVendor(RequestManagementStatus.SUBMITTED));
    router.push(
      VENDOR_ENDPOINTS.PROFILE_SUBMITTED_DETAILS + '?requestId=' + vendorId,
    );
    setShow(false);
  }, [router, vendorId]);
  const { isLoading: isLoadingUpdate } = useResponse({
    response: UpdateRequestResponse,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallBack,
  });

  const DataFormatter = (data: DocumentsData[]): DocumentType[] => {
    return data?.reduce((acc, item) => {
      acc.push({ ...item?.item }); // Assuming verify is a boolean property
      return acc;
    }, [] as DocumentType[]);
  };
  const { data: verificationData } = useGetDocumentsQuery(
    {
      url: APIS_ENDPOINTS.kyc.DOCUMENTS,
      companyId: companyId,
    },
    {
      skip: !companyId,
    },
  );
  useEffect(() => {
    if (isLoading) {
      dispatch(setPageLoader(true));
    } else if (isError) {
      if (error && 'data' in error) {
        showToast(error?.data?.message, 'error');
      }
      dispatch(setPageLoader(false));
    } else if (data) {
      setDocOptionsIdentity(DataFormatter(data?.itemsToVerifyIdentity));
      setDocOptionsAddress(DataFormatter(data?.itemsToVerifyAddress));
      dispatch(setPageLoader(false));
    }
  }, [isLoading, isError, data]);
  const handlePrev = useCallback(() => {
    if (pre) {
      pre();
    }
    if (setRefetch) {
      setRefetch(true);
    }
  }, [pre, setRefetch]);
  return (
    <Form className={IsFooterDisabled ? '' : `form-card small`}>
      <Container fluid>
        {pageLoader ? (
          <LoadingSpinner extraClass="listing-spinner" />
        ) : (
          <>
            {/* Identity Section */}
            <div className="inner-title">KYB Details</div>
            <IdentityVerificationSection
              approvedVerificationList={
                verificationData?.approvedVerificationList
              }
              companyId={companyDetails?.id}
              identityDocumentType={identityDocumentType}
              docOptionsIdentity={docOptionsIdentity}
              isAddressVerified={isAddressVerified}
              isIdentityVerified={isIdentityVerified}
              setErrorMessages={setErrorMessages}
              isError={isErrorExist}
              setIsError={setIsErrorExist}
              setIdentityDocumentType={setIdentityDocumentType}
              errors={errors}
              register={register}
              setIsIdentityVerified={setIsIdentityVerified}
              setIsAddressVerified={setIsAddressVerified}
              errorMessage={errorMessage}
              IsFooterDisabled={IsFooterDisabled}
              updateErrorMesaage={updateErrorMesaage}
              setValue={setValue}
              getValues={getValues}
              schema={PROFILE_INFO_STEP_3}
              setChanged={setChanged}
            />
            {!isIdentityVerified && isErrorExist && (
              <ErrorRenderer
                errorMessage={errorMessage}
                documentType={identityDocumentType}
              />
            )}

            {/* Address section */}
            {isIdentityVerified && <div className="divider" />}
            <AddressVerificationSection
              approvedVerificationList={
                verificationData?.approvedVerificationList
              }
              companyId={companyDetails?.id}
              IsFooterDisabled={IsFooterDisabled}
              setIdentityDocumentType={setIdentityDocumentType}
              isError={isErrorExist}
              companyType={companyType}
              setAddressDocumentType={setAddressDocumentType}
              updateErrorMesaage={updateErrorMesaage}
              successMessage={successMessage}
              addressDocumentType={addressDocumentType}
              docOptionsAddress={docOptionsAddress}
              setSuccessMessages={setSuccessMessages}
              setIsIdentityVerified={setIsIdentityVerified}
              isIdentityVerified={isIdentityVerified}
              setIsAddressVerified={setIsAddressVerified}
              isAddressVerified={isAddressVerified}
              setErrorMessages={setErrorMessages}
              setValue={setValue}
              getValues={getValues}
              errorMessage={errorMessage}
              schema={PROFILE_INFO_STEP_3}
              setIsError={setIsErrorExist}
              errors={errors}
              register={register}
              setChanged={setChanged}
            />
            {isIdentityVerified &&
              isErrorExist &&
              isAddressVerified === false && (
                <ErrorRenderer
                  errorMessage={errorMessage}
                  documentType={addressDocumentType}
                />
              )}
          </>
        )}
        {IsFooterDisabled ? (
          <></>
        ) : (
          <StepperFooter<ProfileIfoStepPageProps>
            type={buttonTypes.button}
            pre={handlePrev}
            is_submit={true}
            setShow={setShow}
            disabled={
              isAddressVerified === false || isIdentityVerified === false
            }
          />
        )}
        <ConfirmationModal
          disabled={isLoadingUpdate}
          YesButtonText={
            isLoadingUpdate ? ButtonTexts.UPDATING : ButtonTexts.UPDATE
          }
          title={VENDOR_MODAL_CONTENT.SUBMIT_REQUEST.title}
          open={show}
          content={VENDOR_MODAL_CONTENT.SUBMIT_REQUEST.content}
          checkList={[
            {
              label: (
                <p key="terms">
                  I agree to the{' '}
                  <Link
                    href={VENDOR_ENDPOINTS.TERMS_CONDITION}
                    target="_blank"
                    title="Terms of Service"
                  >
                    Terms & Conditions
                  </Link>
                </p>
              ),
              value: 'terms',
            },
          ]}
          onYes={handleSubmission}
          onClose={() => setShow(false)}
        />
      </Container>
    </Form>
  );
};
