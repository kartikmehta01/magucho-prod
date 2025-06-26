import {
  CompanyType,
  LogoType,
  TypeOfOgranisation,
  VendorCreateStepPageProps,
  VendorDetails,
} from '../types';
import {
  CompanyUpdateDetailsType,
  useCreateCompanyStep1Mutation,
  useUpdateCompanyDetailsMutation,
} from '@/service/adminApiServices/vendorOnboarding';
import { Dispatch, SetStateAction, memo, useEffect, useState } from 'react';

import { ADMIN_ENDPOINTS } from 'constants/endpoints';
import { ROLES } from '@/features/authentication/types';
import { RequestManagementStatus } from '@/features/admin/types';
import StepperFooter from '../../../components/StepperFooter';
import { VENDOR_REGISTRATION_STEP_1 } from 'constants/vendor.validations';
import VendorOnboardingFormStep1 from '@/components/VendorOnboardingForm/Step1';
import { buttonTypes } from '@/features/vendor/types';
import { findChangedProperties } from '@/features/vendor/constants';
import { useForm } from 'react-hook-form';
import useResponse from 'hooks/useResponse';
import { useRouter } from 'next/navigation';
import { yupResolver } from '@hookform/resolvers/yup';
import ConfirmationModal from '@/components/ConfirmationModal';
import { ButtonTexts, COMPANY_TYPE_MESSAGE } from 'constants/static';

export interface VendorRegisterStepPageProps {
  pre?(): void;
  next?: (withRefetch: boolean) => void;
  type?: buttonTypes;
  cancle(): void;
  vendorId?: string;
  companyId?: string;
  requestId?: string;
  companyDetails?: CompanyType;
  vendorDetails?: VendorDetails;
  setCompanyId?(id: string): void;
  setOrgType?: Dispatch<SetStateAction<TypeOfOgranisation | undefined>>;
  setShowConfirmationModal?: Dispatch<SetStateAction<boolean>>;
  isVendorFilledInfo?: boolean;
  is_submit?: boolean;
  status?: string;
  description?: string;
  setRefetch?: (value: boolean) => void;
  typeofOrganisation?: TypeOfOgranisation;
}

const VendorRegistrationStep1 = memo(
  ({
    next,
    cancle,
    companyId,
    setRefetch,
    companyDetails,
    requestId,
    setCompanyId,
    description,
    is_submit,
    setShowConfirmationModal,
    setOrgType,
    status,
    typeofOrganisation,
    isVendorFilledInfo,
  }: VendorRegisterStepPageProps) => {
    useEffect(() => {
      window.scrollTo(0, 0);
    }, []);

    const {
      register,
      setValue,
      getValues,
      handleSubmit,
      formState: { errors },
    } = useForm({
      resolver: yupResolver(VENDOR_REGISTRATION_STEP_1),
      shouldFocusError: true,
    });
    const [showModal, setShowModal] = useState<boolean>(false);

    const [image, setImage] = useState<LogoType | null>(null);
    const [postCompanyDetails, response] = useCreateCompanyStep1Mutation();
    const [updateCompanyDetails, updateResponse] =
      useUpdateCompanyDetailsMutation();
    const router = useRouter();
    const [isConfirm, setIsConfirm] = useState<boolean>(false);
    const [disableOrgOption, setDisableOrgOption] = useState<boolean>(false);
    const handleSubmitHandler = handleSubmit((bodyData) => {
      // For individual vendors, ensure backend is updated/created before moving to next step
      if (
        typeofOrganisation === TypeOfOgranisation.INDIVIDUAL &&
        !companyId
      ) {
        // Create company for individual
        // TypeScript does not allow requestId in CompanyDetailsType, but backend expects it for associating the request.
        // We cast to 'any' to allow passing requestId.
        postCompanyDetails({
          ...bodyData,
          website: bodyData?.website?.length ? bodyData?.website : null,
          requestId: requestId,
        } as any);
        return;
      }
      if (
        typeofOrganisation === TypeOfOgranisation.INDIVIDUAL &&
        companyId &&
        companyDetails
      ) {
        // Update company for individual
        const changedData = {
          CompanyDetails: findChangedProperties(companyDetails, {
            ...bodyData,
            website: bodyData?.website?.length ? bodyData?.website : null,
          }),
          companyId: companyId,
        };
        if (JSON.stringify(changedData.CompanyDetails) !== '{}') {
          updateCompanyDetails(changedData as CompanyUpdateDetailsType);
        } else if (next) {
          next(true);
        }
        return;
      }
      // For other org types or fallback
      if (next) {
        next(false);
        return;
      }
    });

    const { data, isLoading } = useResponse({
      response,
      ShowErrorToast: true,
      ShowSuccessToast: true,
    });
    const { data: updateData } = useResponse({
      response: updateResponse,
      ShowErrorToast: true,
      ShowSuccessToast: true,
    });

    useEffect(() => {
      if (setRefetch && data) {
        setCompanyId && setCompanyId(data?.id);

        next && next(true);
      }
      if (is_submit && data) {
        next && next(true);
        return;
      }
      if (data && next && setCompanyId) {
        setCompanyId(data?.id);
        next(true);
      }
    }, [data]);
    useEffect(() => {
      if (isConfirm) {
        handleSubmitHandler();
      }
    }, [isConfirm]);

    useEffect(() => {
      if (setRefetch && updateData) {
        setCompanyId && setCompanyId(updateData?.id);
        next && next(true);
      }
      if (is_submit && updateData) {
        return;
      }
      if (
        updateData &&
        next &&
        setCompanyId &&
        status === RequestManagementStatus.INVITED
      ) {
        setCompanyId(updateData?.id);
        next(true);
      }
    }, [updateData]);

    useEffect(() => {
      if (companyDetails) {
        setValue('name', companyDetails.name);
        setValue('businessIndustry', companyDetails.businessIndustry);
        setValue(
          'displayName',
          companyDetails.displayName ?? companyDetails.name,
        );
        setValue('email', companyDetails.email);
        if (companyDetails?.website) {
          setValue('website', companyDetails.website);
        }
        if (companyDetails?.logo) {
          setImage(
            'publicUrl' in companyDetails?.logo ? companyDetails?.logo : null,
          );
        }
        setValue('organizationType', companyDetails.organizationType);
        setValue('contactNumber', companyDetails.contactNumber);
        setValue('countryCode', companyDetails.countryCode);
        companyDetails.description &&
          setValue('description', companyDetails.description);
      }
    }, [companyDetails]);

    useEffect(() => {
      if (companyId) {
        setDisableOrgOption(true);
      } else {
        setDisableOrgOption(false);
      }
    }, [companyId]);

    return (
      <>
        <VendorOnboardingFormStep1
          handleSubmitHandler={handleSubmitHandler}
          setOrgType={setOrgType}
          is_submit={is_submit}
          companyDetails={companyDetails}
          description={description}
          register={register}
          isVendorFilledInfo={isVendorFilledInfo}
          errors={errors}
          isVendor={false}
          typeofOrganisation={typeofOrganisation}
          getValues={getValues}
          disableOrgOption={disableOrgOption}
          disabled={status === RequestManagementStatus.REJECTED}
          disabledClassName="form-card"
          handleSetImages={(...props) => {}}
          handleSetImagesSignature={(...props) => {}}
          image={image}
          schema={VENDOR_REGISTRATION_STEP_1}
          role={ROLES.admin}
          setValue={setValue}
        >
          <StepperFooter<VendorCreateStepPageProps>
            is_submit={
              status !== RequestManagementStatus.INVITED &&
              status !== RequestManagementStatus.INVITE_ACCEPTED &&
              is_submit
            }
            type={buttonTypes.submit}
            submitDisabled={
              status === RequestManagementStatus.REJECTED && is_submit
            }
            cancle={cancle}
          />
        </VendorOnboardingFormStep1>
        <ConfirmationModal
          disabled={isLoading}
          noteClassName={'c-gray'}
          open={showModal}
          YesButtonText={isLoading ? ButtonTexts.CREATING : ButtonTexts.YES}
          onClose={() => {
            setShowModal(false);
            setIsConfirm(false);
          }}
          onYes={() => {
            setIsConfirm(true);
          }}
          title={'Confirm Changes'}
          content={COMPANY_TYPE_MESSAGE}
        />
      </>
    );
  },
);

export default VendorRegistrationStep1;
