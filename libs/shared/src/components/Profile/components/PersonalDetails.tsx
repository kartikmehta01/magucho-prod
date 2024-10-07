import { Button, Card } from '@/React-Bootstrap';
import { COUNTRY_CODE, MIN_AGE_SIGNUP } from 'constants/static';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';
import { useEffect, useState } from 'react';

import { APIS_ENDPOINTS } from 'constants/endpoints';
import { EDIT_PERSONAL_DETAILS } from '../constants/personal.validation';
import Input from '@/elements/Input';
import OtherDetails from './OtherDetails';
import PhoneInput from '@/elements/phoneInput';
import { User } from '@/types';
import { getNestedChangedFields } from '@/features/BankingDetails/constants/functional';
import { hasValidationRules } from 'lib/helper/functional';
import { loginUser } from '@/segments/loggedInUser.Slice';
import moment from 'moment';
import { useForm } from 'react-hook-form';
import useResponse from 'hooks/useResponse';
import { useUpdateProfileMutation } from '@/service/userApi';
import { yupResolver } from '@hookform/resolvers/yup';

const PersonalDetails = () => {
  const [startEdit, setStartEdit] = useState<boolean>(false);
  const maxDate = moment().subtract(MIN_AGE_SIGNUP, 'years');
  const { user } = useAppSelector((state) => state.loggedInUser);
  const [updateProfile, response] = useUpdateProfileMutation();
  const dispatch = useAppDispatch();
  const [phoneNumber, setPhoneNumber] = useState<string>(
    user?.contactNumber ?? '',
  );
  const [isVerifyBtn, setIsVerifyBtn] = useState<boolean | undefined>(
    user.isPhoneVerified,
  );

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(EDIT_PERSONAL_DETAILS),
    shouldFocusError: true,
    defaultValues: {
      email: user?.email,
      firstName: user?.firstName,
      lastName: user?.lastName,
      contactNumber: user?.contactNumber,
      dateOfBirth: user?.dateOfBirth,
      userDetails: user?.userDetails,
      countryCode: user?.countryCode,
    },
  });

  const handleCancelUpdate = () => {
    reset({});
    setStartEdit(false);
  };

  const onSubmitHandler = handleSubmit((bodyData) => {
    const diff = getNestedChangedFields(user, bodyData);
    if (Object.keys(diff).length > 0) {
      const userDetails = getNestedChangedFields(
        user?.userDetails,
        bodyData?.userDetails,
      );
      let newBodyData = {
        ...diff,
      };
      if (Object.keys(userDetails ?? {}).length) {
        newBodyData = {
          ...newBodyData,
          userDetails: {
            ...userDetails,
          },
        } as User;
      } else {
        const { userDetails, ...filteredData } = newBodyData;
        newBodyData = filteredData;
      }
      if (Object.keys(newBodyData)?.length) {
        updateProfile(newBodyData as User);
      } else {
        setStartEdit(false);
      }
    } else {
      setStartEdit(false);
    }
  });

  const handleSuccessCallback = () => {
    dispatch(loginUser());
    setStartEdit(false);
  };

  const handleOnNumberChange = (e: string) => {
    setPhoneNumber(e);
    if (e !== user.contactNumber) {
      setIsVerifyBtn(false);
    } else {
      setIsVerifyBtn(user.isPhoneVerified);
    }
    setValue && setValue('contactNumber', e);
  };

  useEffect(() => {
    if (user) {
      setIsVerifyBtn(user.isPhoneVerified);
    }
  }, [user]);

  useResponse({
    response: response,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback,
  });

  return (
    <Card>
      <Card.Title className="label-left">
        Personal Details
        {!startEdit && (
          <Button
            variant="link"
            className="edit-btn"
            onClick={() => setStartEdit(true)}
          >
            Edit
          </Button>
        )}
      </Card.Title>

      <Input
        label={'Email'}
        name="email"
        type="text"
        defaultValue={user.email}
        disabled={true}
        register={register}
        isEmailVerified={user?.isEmailVerified}
        required={hasValidationRules('email', EDIT_PERSONAL_DETAILS)}
        errors={errors}
      />

      <Input
        label="First Name"
        name="firstName"
        type="text"
        defaultValue={user.firstName}
        disabled={!startEdit || user.isKycVerified}
        register={register}
        required={hasValidationRules('firstName', EDIT_PERSONAL_DETAILS)}
        errors={errors}
      />

      <Input
        label="Last Name"
        name="lastName"
        type="text"
        defaultValue={user.lastName}
        disabled={!startEdit || user.isKycVerified}
        register={register}
        required={hasValidationRules('lastName', EDIT_PERSONAL_DETAILS)}
        errors={errors}
      />
      <PhoneInput
        label="Phone Number"
        name="contactNumber"
        placeholder="Registered Phone Number"
        type="text"
        verifyDisabled={!startEdit}
        value={phoneNumber}
        disabled={!startEdit}
        register={register}
        phoneVerifyUrl={APIS_ENDPOINTS.kyc.USER_VERIFY}
        canVerify={isVerifyBtn}
        isProfileUpdate={true}
        options={COUNTRY_CODE}
        required={hasValidationRules('contactNumber', EDIT_PERSONAL_DETAILS)}
        onChange={handleOnNumberChange}
        max={10}
        errors={errors}
      />

      <Input
        label="DOB"
        type="date"
        name="dateOfBirth"
        disabled={!startEdit}
        defaultValue={user?.dateOfBirth}
        register={register}
        maxDate={maxDate}
        required={hasValidationRules('dateOfBirth', EDIT_PERSONAL_DETAILS)}
        errors={errors}
      />

      <OtherDetails
        setValue={setValue}
        register={register}
        startEdit={startEdit}
        errors={errors}
      />
      {startEdit && (
        <div className="user-profile-footer-btn">
          <Button
            variant="link"
            className="edit-btn me-2"
            onClick={handleCancelUpdate}
          >
            Cancel
          </Button>
          <Button
            variant="link"
            className="edit-btn"
            onClick={() => {
              onSubmitHandler();
            }}
          >
            Update
          </Button>
        </div>
      )}
    </Card>
  );
};

export default PersonalDetails;
