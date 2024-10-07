import {
  AddressInfoMessage,
  ErrorMessageType,
  KycStep,
  KycType,
  ValidationType,
} from '../../../types';
import { useCallback, useEffect, useState } from 'react';
import { useValidateGstMutation } from '@/service/vendorApiServices/kycManagement';

import { Button, Col } from '@/React-Bootstrap';
import Input from '../../../../../../elements/Input';
import { showToast } from '@/toast';
import { hasValidationRules } from 'lib/helper/functional';
import { testGst } from '../../../constants';

interface GstValidationPropsType extends ValidationType {
  defaultValue?: string;
  setIsIdentityVerified?: (value: boolean) => void;
  setIsAddressVerified?: (value: boolean) => void;
  isIdentityVerified?: boolean;
  isAddressVerified?: boolean;
  disabled?: boolean;
  setErrorMessages: (value: ErrorMessageType) => void;
  setValue: any;
  getValues: any;
  schema: any;
  url: string;
  setIsError: (value: boolean) => void;
  setSuccessMessages?: (message: AddressInfoMessage) => void;
  setChanged?: React.Dispatch<React.SetStateAction<boolean>>;
  setDisableDocChange?: React.Dispatch<React.SetStateAction<boolean>>;
}
const GstValidation = ({
  register,
  errors,
  defaultValue = '',
  setValue,
  getValues,
  setIsError,
  schema,
  url,
  setSuccessMessages,
  setErrorMessages,
  setIsIdentityVerified,
  setIsAddressVerified,
  isIdentityVerified,
  isAddressVerified,
  disabled,
  setDisableDocChange,
}: GstValidationPropsType) => {
  const [gstNumber, setGstNumber] = useState<string>(
    defaultValue && defaultValue.length
      ? defaultValue
      : getValues('gstNumber') || '',
  );
  const [validateGst, responseValidate] = useValidateGstMutation();
  const [isInvalid, setIsInvalid] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (
      responseValidate.isSuccess &&
      setIsIdentityVerified &&
      setIsAddressVerified
    ) {
      if (responseValidate?.data?.data?.isValidated) {
        setIsAddressVerified(
          responseValidate?.data?.data?.isValidated ?? false,
        );
        setIsIdentityVerified(
          responseValidate?.data?.data?.isValidated ?? false,
        );
        if (setSuccessMessages)
          setSuccessMessages(responseValidate?.data?.data?.data?.address);

        setError(false);
        showToast('Successfully Verified', 'success');
      } else {
        setErrorMessages(responseValidate?.data?.data);
        setError(true);
      }
      setLoading(false);
      setDisableDocChange && setDisableDocChange(false);
    }
    if (responseValidate.isError) {
      if (responseValidate?.error && 'data' in responseValidate.error) {
        showToast(responseValidate?.error?.data?.message, 'error');
        setErrorMessages &&
          responseValidate?.error?.data?.message &&
          setErrorMessages({
            unmatched: [responseValidate?.error?.data?.message],
            statusCode: responseValidate?.error?.data?.statusCode,
          });
        setError(true);
      }
      setLoading(false);
      setDisableDocChange && setDisableDocChange(false);
    }
  }, [responseValidate]);

  const handleRetry = () => {
    setLoading(false);
    setDisableDocChange && setDisableDocChange(false);
    setError(false);
    setIsInvalid(false);
    setIsError(false);
    setGstNumber('');
    setValue('gstNumber', '');
    setValue('otpgst', '');
  };
  const handleValidate = useCallback(async () => {
    const body = {
      kycType: KycType.GST,
      kycStep: KycStep.VALIDATE,
      idNumber: gstNumber,
    };
    if (gstNumber && testGst(gstNumber)) {
      setLoading(true);
      setDisableDocChange && setDisableDocChange(true);
      validateGst({ ...body, url });
      setValue('gstNumber', gstNumber);
    } else {
      setIsInvalid(true);
    }
  }, [gstNumber]);

  const handleChange = (e: string) => {
    let value = e.toUpperCase();
    value = value.replace(/[^A-Z0-9]/g, '');
    setGstNumber(value);
    setValue('gstNumber', value);
  };

  return (
    <>
      <Col md={5} className="with-edt-btn">
        <Input
          name="gstNumber"
          label="GST Number"
          placeholder="GST Number"
          type="text"
          min={15}
          externalError={isInvalid ? 'Invalid GST Number' : ''}
          required={hasValidationRules('gstNumber', schema)}
          onChange={handleChange}
          max={15}
          value={gstNumber}
          register={register}
          disabled={
            disabled ||
            error ||
            loading ||
            (isIdentityVerified && isAddressVerified)
          }
          errors={errors}
        />
      </Col>
      <Col md={5}>
        {!isAddressVerified && (
          <>
            <Button
              disabled={error || loading}
              className="modal-btn mt-4"
              onClick={handleValidate}
            >
              {loading ? 'Validating...' : 'Validate'}
            </Button>
            {error && (
              <Button className="modal-btn mt-4" onClick={handleRetry}>
                Retry
              </Button>
            )}
          </>
        )}
      </Col>
    </>
  );
};

export default GstValidation;
