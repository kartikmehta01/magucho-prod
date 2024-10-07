import {
  AddressInfoMessage,
  DocumentType,
  ErrorMessageType,
  OrganizationTypes,
  VerifcationTypes,
} from '../../../types';
import { Col, Row } from 'react-bootstrap';
import React, { memo, useEffect, useRef, useState } from 'react';

import AddressHelper from '../AddressHelper';
import CheckBox from '@/elements/CheckBox';
import { DOCUMENTS_VERIFIED_LIST } from 'constants/queryKey';
import { DocType } from '@/features/vendor/types';
import { IValidateDocItem } from '@/components/VendorInfo/ViewOnly';
import { IdentityHelperProps } from '../IdentityHelper';
import KycDocumentRenderer from '../Renderers/KycDocumentRenderer';
import VerifiedDocStatus from '@/components/VendorInfo/VerifiedDocStatus';
import { kycManagementApi } from '@/service/vendorApiServices/kycManagement';
import { useAppDispatch } from 'hooks/storeHook';

interface AddressVerificationSectionProps extends IdentityHelperProps {
  IsFooterDisabled: boolean;
  setIdentityDocumentType: React.Dispatch<
    React.SetStateAction<string | undefined>
  >;
  approvedVerificationList: IValidateDocItem[];
  isError: boolean;
  docOptionsIdentity?: DocumentType[];
  errorMessage?: ErrorMessageType | null;
  updateErrorMesaage: (error: ErrorMessageType | null) => void;
  companyType?: OrganizationTypes | string;
  successMessage?: AddressInfoMessage | null;
  addressDocumentType?: string;
  docOptionsAddress?: DocumentType[];
  setAddressDocumentType: React.Dispatch<
    React.SetStateAction<string | undefined>
  >;
  companyId?: string;
  setSuccessMessages: React.Dispatch<
    React.SetStateAction<AddressInfoMessage | null | undefined>
  >;
  setChanged?: React.Dispatch<React.SetStateAction<boolean>>;
}

const AddressVerificationSection = memo(
  ({
    errors,
    register,
    IsFooterDisabled,
    isAddressVerified,
    setIsError,
    successMessage,
    addressDocumentType,
    companyType,
    docOptionsAddress,
    setAddressDocumentType,
    setSuccessMessages,
    setValue,
    getValues,
    isIdentityVerified,
    setIsAddressVerified,
    updateErrorMesaage,
    setIsIdentityVerified,
    schema,
    setChanged,
    approvedVerificationList,
  }: AddressVerificationSectionProps) => {
    const [disableDocChange, setDisableDocChange] = useState<boolean>(false);
    const dispatch = useAppDispatch();
    const isConfirm = useRef<boolean>(false);
    const refetchDocuments = () => {
      dispatch(kycManagementApi.util.invalidateTags([DOCUMENTS_VERIFIED_LIST]));
    };
    useEffect(() => {
      if (isIdentityVerified) {
        refetchDocuments();
      }
    }, [isIdentityVerified]);

    const handleSelect = (val: boolean) => {
      isConfirm.current = val;
    };

    return (
      <>
        <Row>
          {isIdentityVerified && (
            <Col md={12}>
              <div className="inner-title">
                {!isAddressVerified && 'Address Verification'}
              </div>
              {!successMessage &&
                isAddressVerified &&
                approvedVerificationList &&
                approvedVerificationList?.map(
                  (item: IValidateDocItem) =>
                    item.validates === VerifcationTypes.ADDRESS && (
                      <VerifiedDocStatus key={item?.idNumber} item={item} />
                    ),
                )}
            </Col>
          )}

          {isIdentityVerified &&
            !IsFooterDisabled &&
            isAddressVerified === false && (
              <Col md={12}>
                <Row>
                  <Col md={3}>
                    {companyType && (
                      <KycDocumentRenderer
                        docOptions={docOptionsAddress}
                        isVerified={isAddressVerified}
                        setDocumentType={setAddressDocumentType}
                        disableDocChange={disableDocChange}
                      />
                    )}
                  </Col>

                  <Col md={9}>
                    <AddressHelper
                      isConfirm={isConfirm}
                      isConsentRequired={
                        addressDocumentType === DocType.AADHAR ? true : false
                      }
                      register={register}
                      errors={errors}
                      addressDocumentType={addressDocumentType}
                      setIsAddressVerified={setIsAddressVerified}
                      isAddressVerified={isAddressVerified}
                      setIsError={setIsError}
                      setIsIdentityVerified={setIsIdentityVerified}
                      isIdentityVerified={isIdentityVerified}
                      setErrorMessages={updateErrorMesaage}
                      setValue={setValue}
                      getValues={getValues}
                      schema={schema}
                      setSuccessMessages={setSuccessMessages}
                      setChanged={setChanged}
                      setDisableDocChange={setDisableDocChange}
                    />
                  </Col>
                  {addressDocumentType === DocType.AADHAR && (
                    <div>
                      <p className="mt-3 mb-3">
                        By not providing GST, you acknowledge and agree that the
                        platform will charge GST to the user. This GST amount
                        will not be passed on to you as the vendor.
                        <br />
                        In case you have an individual GST re-register yourself
                        under the (Proprietorship / Individual with GST) option.
                      </p>
                      <CheckBox
                        name={'isGstVerified'}
                        className="no-checkbox-padding"
                        onChange={(e: any) => handleSelect(e?.target?.checked)}
                        label={
                          'I accept and understand the terms regarding GST charges.'
                        }
                      />
                    </div>
                  )}
                </Row>
              </Col>
            )}
        </Row>
        <Row>
          {successMessage?.name && (
            <Col md={12}>
              <div className="success-container">
                <h5>{successMessage?.name}</h5>
                <p>{successMessage?.streetAddress}</p>
                <p>
                  {successMessage?.state}, {successMessage?.city}-{' '}
                  {successMessage?.postalCode}
                </p>
                <p>{successMessage?.country}</p>
              </div>
            </Col>
          )}
        </Row>
      </>
    );
  },
);

export default AddressVerificationSection;
