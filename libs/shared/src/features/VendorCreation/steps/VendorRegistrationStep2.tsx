import { useCallback, useEffect } from 'react';
import {
  useCreateVendorStep2Mutation,
  useUpdateVendorMutation,
} from '@/service/adminApiServices/vendorOnboarding';

import { ADMIN_ENDPOINTS } from 'constants/endpoints';
import { RequestManagementStatus } from '@/features/admin/types';
import StepperFooter from '@/components/StepperFooter';
import { UpdateVendorDetailsType, VendorCreateStepPageProps } from '../types';
import { VendorRegisterStepPageProps } from './VendorRegistrationStep1';
import { buttonTypes } from '@/features/vendor/types';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { yupResolver } from '@hookform/resolvers/yup';
import VendorOnboardingFormStep2 from '@/components/VendorOnboardingForm/Step2';
import { ROLES } from '@/features/authentication/types';
import { findChangedProperties } from '@/features/vendor/constants';
import { VENDOR_REGISTRATION_STEP_2 } from '@/constants';
import useResponse from 'hooks/useResponse';

export default function VendorRegistrationStep2({
  pre,
  next,
  cancle,
  requestId,
  vendorDetails,
  vendorId,
  setRefetch,
  setShowConfirmationModal,
  status,
}: VendorRegisterStepPageProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(VENDOR_REGISTRATION_STEP_2),
    shouldFocusError: true,
  });
  const [createVendor, response] = useCreateVendorStep2Mutation();

  const [updateVendorDetails, UpdateVendorResponse] = useUpdateVendorMutation();
  const router = useRouter();
  useEffect(() => {
    if (vendorDetails?.id) {
      setValue('firstName', vendorDetails?.firstName);
      setValue('lastName', vendorDetails?.lastName);
      setValue('contactNumber', vendorDetails?.contactNumber);
      setValue('email', vendorDetails.email);
      setValue('designation', vendorDetails?.designation);
    }
  }, [vendorDetails]);
  const handleSubmitHandler = handleSubmit((bodyData) => {
    if (status === RequestManagementStatus.REJECTED) {
      router.push(ADMIN_ENDPOINTS.VENDOR_MANAGEMENT.REQUESTS);
      return;
    }
    if (!requestId) {
      requestId = vendorId;
    }
    const newbodyData = {
      ...bodyData,
      requestId,
    };
    if (vendorDetails?.id) {
      const { email, requestId, ...newUpdateDetails } = newbodyData;
      if (
        Object.keys(findChangedProperties(vendorDetails, newUpdateDetails))
          .length === 0 &&
        (status === RequestManagementStatus.INVITED ||
          status === RequestManagementStatus.INVITE_ACCEPTED) &&
        next
      ) {
        next(false);
        return;
      } else if (
        Object.keys(findChangedProperties(vendorDetails, newUpdateDetails))
          .length === 0 &&
        status !== RequestManagementStatus.INVITED
      ) {
        if (status === RequestManagementStatus.INVITE_READY) {
          setShowConfirmationModal && setShowConfirmationModal(true);
          return;
        }
        return router.push(ADMIN_ENDPOINTS.VENDOR_MANAGEMENT.REQUESTS);
      }
      const changedData = {
        VendorDetails: findChangedProperties(
          vendorDetails,
          newUpdateDetails,
        ) as UpdateVendorDetailsType,
        id: vendorDetails.id,
      };
      JSON.stringify(changedData.VendorDetails) !== '{}'
        ? updateVendorDetails(changedData)
        : next && next(false);
    } else {
      createVendor(newbodyData);
    }
  });
  const handleSuccessCallBack = useCallback(() => {
    next && next(true);
  }, []);
  useResponse({
    response,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallBack,
  });
  useResponse({
    response: UpdateVendorResponse,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallBack,
  });

  return (
    <VendorOnboardingFormStep2
      errors={errors}
      vendorDetails={vendorDetails}
      isVendor={false}
      register={register}
      disabled={status === RequestManagementStatus.REJECTED}
      schema={VENDOR_REGISTRATION_STEP_2}
      role={ROLES.admin}
      handleSubmitHandler={handleSubmitHandler}
      setValue={setValue}
    >
      <StepperFooter<VendorCreateStepPageProps>
        is_submit={
          status === RequestManagementStatus.INVITED ||
          status === RequestManagementStatus.INVITE_ACCEPTED
            ? false
            : true
        }
        type={buttonTypes.submit}
        cancle={cancle}
        pre={pre}
        submitDisabled={status === RequestManagementStatus.REJECTED}
      />
    </VendorOnboardingFormStep2>
  );
}
