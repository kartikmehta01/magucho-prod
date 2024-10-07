import {
  APIS_ENDPOINTS,
  COUNTRY_CODE,
  TYPE_OF_ORGANISATION,
  mappedInfoDescription,
} from '@/constants';
import { Button, Col, Form, Row } from '@/React-Bootstrap';
import {
  CompanyType,
  LogoType,
  TypeOfOgranisation,
} from '@/features/VendorCreation/types';
import { memo, useCallback, useEffect, useState } from 'react';
import { useAppDispatch } from 'hooks/storeHook';

import BusinessIndustry from '@/features/admin/components/businessIndustry';
import { FieldErrors } from 'react-hook-form';
import Icon from '../Icon';
import { ImageUpload } from 'types/image';
import Input from '@/elements/Input';
import PhoneInput from '@/elements/phoneInput';
import { ROLES } from '@/features/authentication/types';
import RadioOptions from '@/elements/RadioOptions';
import TextArea from '@/elements/TextArea';
import { UploadCategory } from '@/types';
import UploadImages from '../UploadImages';
import { hasValidationRules } from 'lib/helper/functional';
import { loginUser } from '@/segments/loggedInUser.Slice';

export type VendorOnboardingFormStep1Props = {
  children: React.ReactElement;
  companyDetails?: CompanyType;
  setOrgType?(name: TypeOfOgranisation | undefined): void;
  is_submit?: boolean;
  register?: any;
  handleSetImages(name: string, content: any): void;
  handleSetImagesSignature: (name: string, content: any) => void;
  setRefetch?: (val: boolean) => void;
  errors: FieldErrors;
  isVendor: boolean;
  schema: any;
  disabled?: boolean;
  role: ROLES;
  signature?: LogoType | null;
  getValues(name: string): [];
  handleSubmitHandler(): void;
  image?: LogoType | null;
  disabledClassName?: string;
  disableOrgOption?: boolean;
  setValue?: any;
  editableFeilds?: string[];
  description?: string;
  typeofOrganisation?: TypeOfOgranisation;
  handleViewSignature?: () => void;
  isOnlySignature?: boolean;
  isVendorFilledInfo?: boolean;
  sigLoading?: boolean;
};

const VendorOnboardingFormStep1 = memo(
  ({
    children,
    companyDetails,
    is_submit,
    setOrgType,
    register,
    errors,
    schema,
    role,
    disabled = false,
    isVendor,
    handleSubmitHandler,
    handleSetImages,
    handleSetImagesSignature,
    getValues,
    disabledClassName = '',
    image,
    signature,
    editableFeilds = undefined,
    disableOrgOption = false,
    setValue,
    setRefetch,
    typeofOrganisation,
    handleViewSignature,
    description,
    isOnlySignature = false,
    isVendorFilledInfo = false,
    sigLoading = false,
  }: VendorOnboardingFormStep1Props) => {
    const [isVerifyBtn, setIsVerifyBtn] = useState<boolean | undefined>(
      undefined,
    );
    const [phoneNumber, setPhoneNumber] = useState<string>(
      companyDetails?.contactNumber ?? '',
    );
    const [viewSignature, setViewSignature] = useState<boolean>(true);
    const dispatch = useAppDispatch();
    useEffect(() => {
      if (
        companyDetails?.signatureBasePath &&
        companyDetails.signatureFileName
      ) {
        setViewSignature(false);
      }
    }, [companyDetails]);
    useEffect(() => {
      role === ROLES.vendor && dispatch(loginUser());
    }, [role]);

    const handleOnNumberChange = (e: string) => {
      if (companyDetails?.isPhoneVerified) {
        handleVerifyBtn(e);
      } else {
        role === ROLES.vendor &&
          companyDetails?.organizationType === TypeOfOgranisation.INDIVIDUAL &&
          setIsVerifyBtn(false);
      }
      setPhoneNumber(e);
      if (setValue) setValue('contactNumber', e);
    };
    const handlePhoneVerifySuccess = useCallback(
      (e: string) => {
        if (e && setRefetch) {
          setPhoneNumber(e);
          setRefetch(true);
        }
      },
      [setRefetch],
    );
    const handleVerifyBtn = (e: string) => {
      if (
        companyDetails?.contactNumber !== e &&
        role === ROLES.vendor &&
        companyDetails?.organizationType === TypeOfOgranisation.INDIVIDUAL
      ) {
        setIsVerifyBtn(false);
      } else if (
        companyDetails?.contactNumber === e &&
        role === ROLES.vendor &&
        companyDetails?.organizationType === TypeOfOgranisation.INDIVIDUAL
      ) {
        setIsVerifyBtn(true);
      } else {
        setIsVerifyBtn(undefined);
      }
    };

    useEffect(() => {
      if (companyDetails?.contactNumber) {
        handleOnNumberChange(companyDetails?.contactNumber);
      } else {
        setIsVerifyBtn(undefined);
      }
    }, [
      companyDetails?.contactNumber,
      companyDetails?.isPhoneVerified,
      companyDetails?.contactNumber,
    ]);

    if (isOnlySignature) {
      return (
        <>
          {!viewSignature && (
            <Button variant="link" className="view-signature-btn">
              <span>View Signature</span>
              <Icon
                onClick={() => {
                  if (handleViewSignature) {
                    handleViewSignature();
                    setViewSignature(true);
                  }
                }}
                name="View Signature"
                height={30}
                width={30}
              />
            </Button>
          )}

          {role === ROLES.vendor && viewSignature ? (
            <UploadImages
              isLoading={sigLoading}
              aspectRatio={0}
              isLogo={true}
              errors={errors}
              getValues={getValues}
              setImageData={handleSetImagesSignature}
              name="signature"
              multiple={false}
              isViewOnly={
                isOnlySignature || editableFeilds?.length
                  ? editableFeilds?.includes('signature')
                    ? false
                    : true
                  : !isVendor || disabled
              }
              is_Title={false}
              title={'Signature'}
              item={signature ? [signature] : []}
              required={hasValidationRules('signature', schema)}
              hideAlt={true}
              hideIsPrimary={true}
              hideName={true}
              UploadCategory={UploadCategory.COMPANY_SIGNATURE}
              unoptimized={true}
            />
          ) : null}
        </>
      );
    }

    return (
      <Form
        className={disabled ? `${disabledClassName}` : `form-card`}
        onSubmit={handleSubmitHandler}
      >
        {editableFeilds && editableFeilds?.length && (
          <Button
            onClick={() => {
              handleSubmitHandler();
            }}
            className="modal-btn"
            style={{ float: 'right' }}
            // variant={'link'}
          >
            Update
          </Button>
        )}
        <div className="inner-title">Company Details</div>

        <Row>
          <Col md={12}>
            <RadioOptions
              disabled={
                editableFeilds?.length
                  ? editableFeilds?.includes('organizationType')
                    ? false
                    : true
                  : isVendor || disabled || disableOrgOption
              }
              label="Type of Organization"
              options={TYPE_OF_ORGANISATION}
              name="organizationType"
              register={register}
              onChange={setOrgType}
              errors={errors}
              className="mb-0"
              required={hasValidationRules('organizationType', schema)}
            />
            {!companyDetails?.slug &&
            typeofOrganisation !== TypeOfOgranisation.INDIVIDUAL ? (
              <p className="c-grey mb-4">
                Upon clicking next on this step the company type will be saved
                and can’t be edited.
              </p>
            ) : null}
          </Col>
        </Row>
        <Row>
          <Col md={4}>
            <Input
              label={`${is_submit || companyDetails?.organizationType === TypeOfOgranisation.INDIVIDUAL ? 'Full' : 'Business'} Name`}
              name="name"
              placeholder={`${is_submit ? '' : 'Business'} Name`}
              type="text"
              register={register}
              errors={errors}
              disabled={
                companyDetails?.isIdentityVerified || editableFeilds?.length
                  ? editableFeilds?.includes('name')
                    ? false
                    : true
                  : disabled
              }
              defaultValue={companyDetails?.name}
              hoverTitle={
                is_submit ||
                companyDetails?.organizationType ===
                  TypeOfOgranisation.INDIVIDUAL
                  ? mappedInfoDescription.COMPANY_INFO_MESSAGES.INDIVIDUAL_NAME
                  : mappedInfoDescription.COMPANY_INFO_MESSAGES.BUSINESS_NAME
              }
              required={hasValidationRules('name', schema)}
            />
          </Col>
          <Col md={4}>
            <Input
              disabled={
                editableFeilds?.length
                  ? editableFeilds?.includes('email')
                    ? false
                    : true
                  : is_submit || disabled || role === ROLES.vendor
              }
              label={`${is_submit ? '' : 'Business'} Email`}
              name="email"
              placeholder={`${is_submit ? '' : 'Business'} Email`}
              type="text"
              register={register}
              errors={errors}
              defaultValue={companyDetails?.email}
              hoverTitle={
                mappedInfoDescription.COMPANY_INFO_MESSAGES.BUSINESS_EMAIL
              }
              required={hasValidationRules('email', schema)}
            />
          </Col>
          <Col md={4}>
            <PhoneInput
              label="Registered Phone Number"
              name="contactNumber"
              placeholder="Registered Phone Number"
              type="text"
              register={register}
              options={COUNTRY_CODE}
              errors={errors}
              handlePhoneVerifySuccess={handlePhoneVerifySuccess}
              disabled={
                editableFeilds?.length
                  ? editableFeilds?.includes('contactNumber')
                    ? false
                    : true
                  : disabled
              }
              phoneVerifyUrl={APIS_ENDPOINTS.kyc.HOME}
              canVerify={isVerifyBtn}
              hoverTitle={
                mappedInfoDescription.COMPANY_INFO_MESSAGES
                  .BUSINESS_CONTACT_NUMBER
              }
              value={phoneNumber}
              max={10}
              onChange={handleOnNumberChange}
              required={hasValidationRules('contactNumber', schema)}
            />
          </Col>
        </Row>
        <Row>
          <Col md={4}>
            <Input
              label="Website"
              name="website"
              placeholder="Website"
              type="text"
              disabled={
                editableFeilds?.length
                  ? editableFeilds?.includes('website')
                    ? false
                    : true
                  : disabled
              }
              register={register}
              errors={errors}
              defaultValue={companyDetails?.website}
              hoverTitle={
                mappedInfoDescription.COMPANY_INFO_MESSAGES.BUSINESS_WEBSITE
              }
              required={hasValidationRules('website', schema)}
            />
          </Col>
          <Col md={4}>
            <Input
              label="Display Name"
              name="displayName"
              placeholder="Display Name"
              type="text"
              disabled={
                editableFeilds?.length
                  ? editableFeilds?.includes('displayName')
                    ? false
                    : true
                  : disabled
              }
              register={register}
              defaultValue={companyDetails?.displayName}
              errors={errors}
              hoverTitle={
                mappedInfoDescription.COMPANY_INFO_MESSAGES
                  .BUSINESS_DISPLAY_NAME
              }
              required={hasValidationRules('displayName', schema)}
            />
          </Col>
          <Col md={4}>
            <BusinessIndustry
              label="Business Industry"
              name="businessIndustry"
              register={register}
              errors={errors}
              disabled={
                editableFeilds?.length
                  ? editableFeilds?.includes('businessIndustry')
                    ? false
                    : true
                  : disabled
              }
              defaultValue={companyDetails?.businessIndustry}
              hoverTitle={
                mappedInfoDescription.COMPANY_INFO_MESSAGES.BUSINESS_INDUSTRY
              }
              required={hasValidationRules('businessIndustry', schema)}
            />
          </Col>
        </Row>
        <Row>
          {(role === ROLES.admin && image?.publicUrl) ||
          role === ROLES.vendor ? (
            <Col md={4}>
              <UploadImages
                aspectRatio={0}
                isLogo={true}
                errors={errors}
                getValues={getValues}
                setImageData={handleSetImages}
                name="logo"
                multiple={false}
                isViewOnly={
                  editableFeilds?.length
                    ? editableFeilds?.includes('logo')
                      ? false
                      : true
                    : !isVendor || disabled
                }
                is_Title={false}
                title={`${isVendor ? 'Add ' : ''} Business logo`}
                item={image ? ([image] as ImageUpload[]) : []}
                required={hasValidationRules('logo', schema)}
                hideAlt={true}
                hideIsPrimary={true}
                hideName={true}
                UploadCategory={UploadCategory.COMPANY_LOGO}
              />
            </Col>
          ) : (
            <></>
          )}
          {!viewSignature && (
            <Col md={4}>
              <Button variant="link" className="view-signature-btn">
                <span>View Signature</span>
                <Icon
                  onClick={() => {
                    if (handleViewSignature) {
                      handleViewSignature();
                      setViewSignature(true);
                    }
                  }}
                  name="View Signature"
                  height={30}
                  width={30}
                />
              </Button>
            </Col>
          )}
          {role === ROLES.vendor && viewSignature ? (
            <Col md={4}>
              <UploadImages
                aspectRatio={0}
                isLogo={true}
                errors={errors}
                isLoading={sigLoading}
                getValues={getValues}
                setImageData={handleSetImagesSignature}
                name="signature"
                multiple={false}
                isViewOnly={
                  editableFeilds?.length
                    ? editableFeilds?.includes('signature')
                      ? false
                      : true
                    : !isVendor || disabled
                }
                is_Title={false}
                title={`${isVendor ? 'Add ' : ''} Signature`}
                item={signature ? [signature] : []}
                required={hasValidationRules('signature', schema)}
                hideAlt={true}
                hideIsPrimary={true}
                hideName={true}
                UploadCategory={UploadCategory.COMPANY_SIGNATURE}
                unoptimized={true}
              />
            </Col>
          ) : (
            <></>
          )}
          <Col md={8}>
            <TextArea
              row={4}
              label={
                isVendorFilledInfo === false && role === ROLES.admin
                  ? 'Message'
                  : 'Description'
              }
              name="description"
              placeholder={
                'Briefly describe your business (10 - 2500 characters)'
              }
              type="text"
              register={register}
              hoverTitle={
                mappedInfoDescription.COMPANY_INFO_MESSAGES.BUSINESS_DESCRIPTION
              }
              errors={errors}
              disabled={
                editableFeilds?.length
                  ? editableFeilds?.includes('description')
                    ? false
                    : true
                  : !isVendor || disabled
              }
              defaultValue={description ?? companyDetails?.description}
              required={hasValidationRules('description', schema)}
            />
          </Col>
        </Row>
        {children}
      </Form>
    );
  },
);
export default VendorOnboardingFormStep1;
