import {
  UpdateVendorDetailsBodyType,
  UpdateVendorDetailsType,
} from '@/features/VendorCreation/types';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';
import { useCallback, useEffect, useState } from 'react';

import ConfirmationModal from '@/components/ConfirmationModal';
import { PHONE_NUMBER_UPDATE_CONTENT } from 'constants/static';
import { PROFILE_INFO_STEP_2 } from 'constants/vendor.validations';
import { ProfileIfoStepPageProps } from '../types';
import { ProfileInfoStepsProps } from './ProfileInfoStep1';
import { ROLES } from '@/features/authentication/types';
import StepperFooter from '@/components/StepperFooter';
import VendorOnboardingFormStep2 from '@/components/VendorOnboardingForm/Step2';
import { buttonTypes } from '@/features/vendor/types';
import { filterEditableFields } from 'lib/helper/functional';
import { findChangedProperties } from '../../constants';
import { loginUser } from '@/segments/loggedInUser.Slice';
import { useForm } from 'react-hook-form';
import useResponse from 'hooks/useResponse';
import { useUpdateVendorMutation } from '@/service/adminApiServices/vendorOnboarding';
import { yupResolver } from '@hookform/resolvers/yup';

export default function ProfileInfoStep2({
  pre,
  next,
  vendorDetails,
  setRefetch,
  editableFeilds,
  IsFooterDisabled = false,
  setEdit,
}: ProfileInfoStepsProps) {
  useEffect(() => {
    if (!setEdit) window.scrollTo(0, 0);
  }, []);

  const {
    register,
    setValue,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(PROFILE_INFO_STEP_2),
    shouldFocusError: true,
  });
  const { user } = useAppSelector((state) => state.loggedInUser);
  const [updateVendorDetails, UpdateVendorResponse] = useUpdateVendorMutation();
  const [body, setBody] = useState<UpdateVendorDetailsBodyType>();
  const [show, setShow] = useState<boolean>(false);
  const [isNameUpdated, setIsNameUpdated] = useState<boolean>(false);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (vendorDetails?.id) {
      setValue('firstName', vendorDetails?.firstName);
      setValue('lastName', vendorDetails?.lastName);
      setValue('contactNumber', vendorDetails?.contactNumber ?? '');
      setValue('email', vendorDetails?.email);
    }
  }, [vendorDetails]);
  const handleErrorCallback = useCallback(() => {
    if (setEdit) setEdit(false);
  }, [setEdit]);
  const handleSubmitHandler = handleSubmit((bodyData) => {
    console.log('Starting update process with data:', bodyData);
    const newbodyData = {
      ...bodyData,
      id: vendorDetails?.id,
    };
    if (
      Object.keys(findChangedProperties(vendorDetails, bodyData)).length ===
        0 &&
      next
    ) {
      next();
      return;
    } else if (
      Object.keys(findChangedProperties(vendorDetails, bodyData)).includes(
        'firstName',
      ) ||
      Object.keys(findChangedProperties(vendorDetails, bodyData)).includes(
        'lastName',
      )
    ) {
      setIsNameUpdated(true);
    }
    if (vendorDetails?.id) {
      const changedProperties = findChangedProperties(vendorDetails, bodyData);
      let newJsonData = {
        id: vendorDetails?.id,
        VendorDetails: {
          ...changedProperties,
          email: bodyData.email,
          firstName: bodyData.firstName,
          lastName: bodyData.lastName,
          contactNumber: bodyData.contactNumber
        } as UpdateVendorDetailsType
      };

      console.log('Original vendor details:', vendorDetails);
      console.log('New form data:', bodyData);
      console.log('Changed properties:', changedProperties);
      console.log('Final update payload:', newJsonData);

      const isPhoneChanged = user?.contactNumber !== bodyData?.contactNumber;
      const isEmailChanged = user?.email !== bodyData?.email;

      if (
        !setEdit &&
        ((isPhoneChanged && user?.isPhoneVerified) || 
         (isEmailChanged && user?.isEmailVerified))
      ) {
        setShow(true);
        setBody(newJsonData as UpdateVendorDetailsBodyType);
      } else {
        if (
          Object.keys(changedProperties).length
        ) {
          if (newJsonData && editableFeilds && editableFeilds?.length) {
            let newBodyData = filterEditableFields<UpdateVendorDetailsType>(
              editableFeilds,
              newJsonData.VendorDetails
            );
            newJsonData = {
              VendorDetails: {
                ...newBodyData,
                email: bodyData.email,
                firstName: bodyData.firstName,
                lastName: bodyData.lastName,
                contactNumber: bodyData.contactNumber
              } as UpdateVendorDetailsType,
              id: newJsonData.id,
            };
            if (!Object.keys(newBodyData)?.length) {
              return handleErrorCallback();
            }
          }
          console.log('API Endpoint:', '/api/v1/vendor/update');
          console.log('Data being sent:', newJsonData);
          updateVendorDetails(newJsonData as UpdateVendorDetailsBodyType);
        } else {
          if (next) next();
          if (editableFeilds && editableFeilds?.length) {
            return handleErrorCallback();
          }
        }
      }
    }
  });
  const onYes = (body?: UpdateVendorDetailsBodyType) => {
    if (body) {
      console.log('API Endpoint (Confirmation Modal):', '/api/v1/vendor/update');
      console.log('Data being sent (Confirmation Modal):', body);
      updateVendorDetails(body);
    }
  };

  const handleUpdateSuccessCallback = useCallback(() => {
    if (isNameUpdated) {
      dispatch(loginUser());
    }
    if (setRefetch) {
      setRefetch(true);
      console.log('Triggering refetch for both vendor and company details');
    }
    if (setEdit) setEdit(false);
    if (next) next();
  }, [next, isNameUpdated, setEdit, setRefetch]);
  useResponse({
    response: UpdateVendorResponse,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleUpdateSuccessCallback,
    handleErrorCallback: handleErrorCallback,
  });

  return (
    <VendorOnboardingFormStep2
      editableFeilds={editableFeilds}
      scrollable={setEdit ? false : true}
      handleSubmitHandler={handleSubmitHandler}
      vendorDetails={vendorDetails}
      register={register}
      errors={errors}
      disabled={IsFooterDisabled}
      isVendor={true}
      getValues={getValues}
      role={ROLES.vendor}
      schema={PROFILE_INFO_STEP_2}
    >
      {IsFooterDisabled ? (
        <></>
      ) : (
        <>
          <StepperFooter<ProfileIfoStepPageProps>
            type={buttonTypes.submit}
            is_submit={false}
            pre={pre}
          />
          <ConfirmationModal
            open={show}
            onClose={() => setShow(false)}
            onYes={() => onYes(body)}
            title={PHONE_NUMBER_UPDATE_CONTENT.EDIT.title}
            content={PHONE_NUMBER_UPDATE_CONTENT.EDIT.content}
          />
        </>
      )}
    </VendorOnboardingFormStep2>
  );
}
