import { Button, Col, Form, Row } from '@/React-Bootstrap';
import { COUNTRY_CODE, mappedInfoDescription } from 'constants/static';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';
import { useEffect, useState } from 'react';

import { APIS_ENDPOINTS } from 'constants/endpoints';
import { FieldErrors } from 'react-hook-form';
import Input from 'elements/Input';
import PhoneInput from '@/elements/phoneInput';
import { ROLES } from '@/features/authentication/types';
import { User } from 'types/user';
import { VendorDetails } from '@/features/VendorCreation/types';
import { hasValidationRules } from 'lib/helper/functional';
import { loginUser } from '@/segments/loggedInUser.Slice';

interface VendorOnboardingFormStep2Props {
  vendorDetails?: User | VendorDetails;
  children: React.ReactElement;
  is_submit?: boolean;
  register?: any;
  errors: FieldErrors;
  isVendor: boolean;
  schema: any;
  editableFeilds?: string[];
  disabled?: boolean;
  role: ROLES;
  getValues?(name: string): [];
  handleSubmitHandler(): void;
  setValue?: any;
  scrollable?: boolean;
}
export default function VendorOnboardingFormStep2({
  children,
  register,
  vendorDetails,
  errors,
  editableFeilds,
  isVendor,
  schema,
  disabled = false,
  handleSubmitHandler,
  setValue,
  scrollable = true,
  role,
}: VendorOnboardingFormStep2Props) {
  useEffect(() => {
    if (scrollable) window.scrollTo(0, 0);
  }, []);
  const { user } = useAppSelector((state) => state.loggedInUser);
  const [phoneNumber, setPhoneNumber] = useState<string>(
    vendorDetails?.contactNumber ?? '',
  );
  const [isVerifyBtn, setIsVerifyBtn] = useState<boolean | undefined>(
    undefined,
  );

  const handleOnNumberChange = (e: string) => {
    if (user.isPhoneVerified) {
      handleVerifyBtn(e);
    } else {
      isVendor && setIsVerifyBtn(false);
    }
    setPhoneNumber(e);
    setValue && setValue('contactNumber', e);
  };

  const handleVerifyBtn = (e: string) => {
    if (user.contactNumber !== e && isVendor) {
      setIsVerifyBtn(false);
    } else if (user.contactNumber === e && isVendor) {
      setIsVerifyBtn(true);
    } else {
      setIsVerifyBtn(undefined);
    }
  };

  useEffect(() => {
    console.log(editableFeilds)
    if (user?.contactNumber) {
      handleOnNumberChange(user?.contactNumber);
    } else {
      setIsVerifyBtn(undefined);
    }
  }, [user?.contactNumber, user.isPhoneVerified]);

  const dispatch = useAppDispatch();

  useEffect(() => {
    role === ROLES.vendor && dispatch(loginUser());
  }, [role]);
  return (
    <Form
      className={disabled ? '' : `form-card`}
      onSubmit={handleSubmitHandler}
    >
      {editableFeilds && editableFeilds?.length && (
        <Button
          onClick={() => {
            handleSubmitHandler();
          }}
          // variant={'link'}
          className="modal-btn"
          style={{ float: 'right' }}
        >
          update
        </Button>
      )}
      <div className="inner-title">Company Admin Details</div>
      <Row>
        <Col md={6}>
          <Input
            label="Email"
            name="email"
            placeholder="Email"
            type="text"
            disabled={
              editableFeilds?.length
                ? editableFeilds?.includes('email')
                  ? false
                  : true
                : vendorDetails?.email
                  ? true
                  : false || disabled || role === ROLES.vendor
            }
            register={register}
            errors={errors}
            defaultValue={vendorDetails?.email}
            hoverTitle={mappedInfoDescription.VENDOR_INFO_MESSAGES.VENDOR_EMAIL}
            required={hasValidationRules('email', schema)}
          />
        </Col>
        <Col md={6}>
          <PhoneInput
            label="Contact Number"
            name="contactNumber"
            placeholder="Contact Number"
            type="text"
            disabled={
              editableFeilds?.length
                ? editableFeilds?.includes('contactNumber')
                  ? false
                  : true
                : disabled
            }
            register={register}
            options={COUNTRY_CODE}
            errors={errors}
            defaultValue={user?.contactNumber}
            hoverTitle={
              mappedInfoDescription.VENDOR_INFO_MESSAGES.VENDOR_CONTACT_NUMBER
            }
            canVerify={isVerifyBtn}
            isProfileUpdate={true}
            phoneVerifyUrl={APIS_ENDPOINTS.kyc.USER_VERIFY}
            required={hasValidationRules('contactNumber', schema)}
            value={phoneNumber}
            max={10}
            onChange={handleOnNumberChange}
          />
        </Col>
        <Col md={6}>
          <Input
            label="First Name"
            name="firstName"
            placeholder="FirstName"
            type="text"
            register={register}
            disabled={
              editableFeilds?.length
                ? editableFeilds?.includes('firstName')
                  ? false
                  : true
                : disabled
            }
            errors={errors}
            defaultValue={vendorDetails?.firstName}
            hoverTitle={
              mappedInfoDescription.VENDOR_INFO_MESSAGES.VENDOR_FIRSTNAME
            }
            required={hasValidationRules('firstName', schema)}
          />
        </Col>
        <Col md={6}>
          <Input
            label="Last Name"
            name="lastName"
            placeholder="Last Name"
            type="text"
            register={register}
            errors={errors}
            disabled={
              editableFeilds?.length
                ? editableFeilds?.includes('lastName')
                  ? false
                  : true
                : disabled
            }
            defaultValue={vendorDetails?.lastName}
            hoverTitle={
              mappedInfoDescription.VENDOR_INFO_MESSAGES.VENDOR_LASTNAME
            }
            required={hasValidationRules('lastName', schema)}
          />
        </Col>
        {/* this will be used in future */}
        {/* {isVendor && (
          <Col md={6}>
            <Input
              label="Designation"
              name="designation"
              placeholder="Designation"
              type="text"
              required={hasValidationRules('designation', schema)}
              register={register}
              errors={errors}
              defaultValue={vendorDetails?.designation ?? null}
            />
          </Col>
        )} */}
      </Row>
      {children}
    </Form>
  );
}
