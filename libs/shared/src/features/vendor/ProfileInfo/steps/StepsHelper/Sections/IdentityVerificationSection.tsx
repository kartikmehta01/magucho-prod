// IdentityVerificationSection.js

import React, { useEffect, useState } from 'react';
import { Row, Col, Form } from 'react-bootstrap';
import KycDocumentRenderer from '../Renderers/KycDocumentRenderer';
import IdentityHelper, { IdentityHelperProps } from '../IdentityHelper';
import {
  DocumentType,
  ErrorMessageType,
  IdentityInfoMessage,
  VerifcationTypes,
} from '../../../types';
import { IValidateDocItem } from '@/components/VendorInfo/ViewOnly';
import VerifiedDocStatus from '@/components/VendorInfo/VerifiedDocStatus';
import { kycManagementApi } from '@/service/vendorApiServices/kycManagement';
import { useAppDispatch } from 'hooks/storeHook';
import { DOCUMENTS_VERIFIED_LIST } from 'constants/queryKey';

interface IdentityVerificationSectionProps extends IdentityHelperProps {
  IsFooterDisabled: boolean;
  setIdentityDocumentType: React.Dispatch<
    React.SetStateAction<string | undefined>
  >;
  approvedVerificationList: IValidateDocItem[];
  isError: boolean;
  companyId?: string;
  docOptionsIdentity?: DocumentType[];
  errorMessage?: ErrorMessageType | null;
  updateErrorMesaage: (error: ErrorMessageType | null) => void;
  setChanged?: React.Dispatch<React.SetStateAction<boolean>>;
}
const IdentityVerificationSection = ({
  isIdentityVerified,
  isAddressVerified,
  IsFooterDisabled,
  setIdentityDocumentType,
  errors,
  register,
  identityDocumentType,
  setIsIdentityVerified,
  setIsAddressVerified,
  setIsError,
  schema,
  updateErrorMesaage,
  setValue,
  getValues,
  docOptionsIdentity,
  approvedVerificationList,
  setChanged,
}: IdentityVerificationSectionProps) => {
  const [identitySuccessMessage, setIdentitySuccessMessages] =
    useState<IdentityInfoMessage | null>();
  const dispatch = useAppDispatch();

  const refetchDocuments = () => {
    dispatch(kycManagementApi.util.invalidateTags([DOCUMENTS_VERIFIED_LIST]));
  };
  useEffect(() => {
    if (isAddressVerified) {
      refetchDocuments();
    }
  }, [isAddressVerified]);
  return (
    <>
      <Row>
        <Col md={12}>
          <div
            className="inner-title"
            style={{
              color:
                isIdentityVerified && !isAddressVerified ? 'gray' : 'black',
            }}
          >
            {!isIdentityVerified && 'Identity Verification'}
          </div>

          {isIdentityVerified &&
            !identitySuccessMessage &&
            approvedVerificationList &&
            approvedVerificationList?.map(
              (item: IValidateDocItem) =>
                item.validates === VerifcationTypes.IDENTITY && (
                  <VerifiedDocStatus key={item?.idNumber} item={item} />
                ),
            )}
        </Col>
        {!isIdentityVerified && !IsFooterDisabled && (
          <Col md={12}>
            <Row>
              <Col md={3}>
                <Form.Group className="form-group">
                  <KycDocumentRenderer
                    docOptions={docOptionsIdentity}
                    isVerified={isIdentityVerified}
                    setDocumentType={setIdentityDocumentType}
                  />
                </Form.Group>
              </Col>
              <Col md={9}>
                <IdentityHelper
                  setIdentitySuccessMessages={setIdentitySuccessMessages}
                  errors={errors}
                  register={register}
                  identityDocumentType={identityDocumentType}
                  setIsIdentityVerified={setIsIdentityVerified}
                  isIdentityVerified={isIdentityVerified}
                  setIsAddressVerified={setIsAddressVerified}
                  setIsError={setIsError}
                  isAddressVerified={isAddressVerified}
                  setErrorMessages={updateErrorMesaage}
                  setValue={setValue}
                  getValues={getValues}
                  schema={schema}
                  setChanged={setChanged}
                />
              </Col>
            </Row>
          </Col>
        )}
      </Row>
      <Row>
        {(isIdentityVerified || IsFooterDisabled) &&
          identitySuccessMessage?.kycType && (
            <Col>
              <div className="success-container">
                <h5>{identitySuccessMessage?.kycType}</h5>
                <p>{identitySuccessMessage.idNumber}</p>
              </div>
            </Col>
          )}
      </Row>
    </>
  );
};

export default IdentityVerificationSection;
