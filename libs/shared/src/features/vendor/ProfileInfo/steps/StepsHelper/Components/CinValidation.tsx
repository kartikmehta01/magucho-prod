import { useCallback, useEffect, useState } from 'react';
import Input from '../../../../../../elements/Input';
import {
  AddressInfoMessage,
  ErrorMessageType,
  KycStep,
  KycType,
  ValidationType,
} from '../../../types';
import { Button, Col } from '@/React-Bootstrap';
import { showToast } from '@/toast';
import { useValidateCinMutation } from '@/service/vendorApiServices/kycManagement';
import { hasValidationRules } from 'lib/helper/functional';
import { testCIN } from '../../../constants';
interface CinValidationPropsType extends ValidationType {
  setIsAddressVerified?: (value: boolean) => void;
  setIsError: (value: boolean) => void;
  isAddressVerified?: boolean;
  setErrorMessages: (value: ErrorMessageType) => void;
  setValue: any;
  getValues: any;
  schema: any;
  url: string;
  setSuccessMessages?: (message: AddressInfoMessage) => void;
  setChanged?: React.Dispatch<React.SetStateAction<boolean>>;
  setDisableDocChange: React.Dispatch<React.SetStateAction<boolean>>;
}
const CinValidation = ({
  register,
  errors,
  setValue,
  getValues,
  url,
  setSuccessMessages,
  setIsAddressVerified,
  setErrorMessages,
  isAddressVerified,
  setIsError,
  schema,
  setChanged,
  setDisableDocChange,
}: CinValidationPropsType) => {
  const [cinNumber, setCinNumber] = useState<string>(
    getValues('cinNumber') ?? '',
  );
  const [validateCin, response] = useValidateCinMutation();
  const [error, setError] = useState<boolean>(false);
  const [isIsInvalid, setIsInvalid] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const handleValidateAdhaar = useCallback(async () => {
    setIsError(false);
    const body = {
      kycType: KycType.CIN,
      kycStep: KycStep.VALIDATE,
      idNumber: cinNumber,
    };
    if (cinNumber && testCIN(cinNumber)) {
      setLoading(true);
      setDisableDocChange(true);
      validateCin({ ...body, url });
      setValue('cinNumber', cinNumber);
      setIsInvalid(false);
    } else {
      setIsInvalid(true);
    }
  }, [cinNumber]);

  const handleRetry = useCallback(() => {
    setLoading(false);
    setDisableDocChange(false);
    setIsError(false);
    setError(false);
    setValue('cinNumber', '');
    setIsInvalid(false);
    setCinNumber('');
  }, []);

  useEffect(() => {
    if (response.isSuccess && setIsAddressVerified) {
      if (response?.data?.data?.isValidated) {
        setError(false);
        showToast(response?.data?.message, 'success');
        if (setSuccessMessages)
          setSuccessMessages(response?.data?.data?.data?.address);
        setIsAddressVerified(response?.data?.data?.isValidated ?? false);
      } else {
        setErrorMessages(response?.data?.data);
        setError(true);
      }
      setLoading(false);
      setDisableDocChange(false);
    }
    if (response.isError) {
      if (response?.error && 'data' in response.error) {
        showToast(response?.error?.data?.message, 'error');
        setErrorMessages &&
          response?.error?.data?.message &&
          setErrorMessages({
            unmatched: [response?.error?.data?.message],
            statusCode: response?.error?.data?.statusCode,
          });
        setError(true);
      }
      setLoading(false);
      setDisableDocChange(false);
    }
  }, [response]);

  const handleChange = (e: string) => {
    let value = e.toUpperCase();
    value = value.replace(/[^A-Z0-9]/g, '');
    setCinNumber(value);
    setValue('cinNumber', value);
  };

  return (
    <>
      <Col md={5}>
        <Input
          label="CIN"
          name="cinNumber"
          placeholder="Enter CIN"
          type="text"
          register={register}
          externalError={isIsInvalid ? 'Invalid Cin Number' : ''}
          errors={errors}
          disabled={isAddressVerified || error || loading}
          required={hasValidationRules('cinNumber', schema)}
          value={cinNumber}
          max={21}
          onChange={handleChange}
        />
      </Col>
      <Col md={5}>
        {!isAddressVerified && (
          <>
            <Button
              disabled={error || loading}
              className="modal-btn mt-4"
              onClick={handleValidateAdhaar}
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

export default CinValidation;
