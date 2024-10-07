import {
  ErrorMessageType,
  IdentityInfoMessage,
  KycStep,
  KycType,
  ValidationType,
} from '../../../types';
import { useCallback, useEffect, useState } from 'react';

import { Button, Col, Row } from '@/React-Bootstrap';
import Input from '../../../../../../elements/Input';
import { showToast } from '@/toast';
import { useValidatePanMutation } from '@/service/vendorApiServices/kycManagement';
import { hasValidationRules } from 'lib/helper/functional';
import { testPAN } from '../../../constants';

interface PanValidationPropsType extends ValidationType {
  setIsIdentityVerified?: (value: boolean) => void;
  isIdentityVerified?: boolean;
  defaultValue?: string;
  disabled?: boolean;
  setErrorMessages?: (value: ErrorMessageType) => void;
  setValue: any;
  setIsError: (value: boolean) => void;
  getValues: any;
  url: string;
  schema: any;
  setIdentitySuccessMessages?: React.Dispatch<
    React.SetStateAction<IdentityInfoMessage | null | undefined>
  >;
  setChanged?: React.Dispatch<React.SetStateAction<boolean>>;
}
const PanValidation = ({
  register,
  errors,
  defaultValue = '',
  disabled = false,
  setErrorMessages,
  setValue,
  url,
  schema,
  getValues,
  setIsError,
  setIsIdentityVerified,
  isIdentityVerified,
  setIdentitySuccessMessages,
  setChanged,
}: PanValidationPropsType) => {
  const [panNumber, setPanNumber] = useState<string>(
    defaultValue && defaultValue.length
      ? defaultValue
      : getValues('panNumber') || '',
  );
  const [ValidatePan, response] = useValidatePanMutation();
  const [isInvalid, setIsInvalid] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);
  const [isDisabled, setIsDisabled] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const handleValidatePanCard = useCallback(async () => {
    setIsError(false);
    const body = {
      kycType: KycType.PAN,
      kycStep: KycStep.VALIDATE,
      idNumber: panNumber,
    };
    if (panNumber && testPAN(panNumber)) {
      setLoading(true);
      setValue('panNumber', panNumber);
      ValidatePan({ ...body, url });
      setIsDisabled(false);
      setIsInvalid(false);
    } else {
      setIsInvalid(true);
    }
  }, [panNumber]);

  const handleRetry = useCallback(() => {
    setLoading(false);
    setIsError(false);
    setError(false);
    setValue('panNumber', '');
    setIsInvalid(false);
    setPanNumber('');
  }, []);

  useEffect(() => {
    if (response.isSuccess && setIsIdentityVerified) {
      if (response?.data?.data?.isValidated) {
        showToast(response?.data?.message, 'success');
        setError(false);
        setIsIdentityVerified(response?.data?.data?.isValidated ?? false);
        setIsDisabled(true);
        setIdentitySuccessMessages &&
          setIdentitySuccessMessages({
            kycType: response?.data?.data?.kycType,
            idNumber: response?.data?.data?.idNumber,
          });
        // setChanged && setChanged(true);
      } else if (setErrorMessages) {
        setIsDisabled(false);
        setError(true);
        setErrorMessages(response?.data?.data);
      }
      setLoading(false);
    }
    if (response.isError) {
      if (response?.error && 'data' in response.error) {
        showToast(response?.error?.data?.message, 'error');
        setIsDisabled(false);
        setErrorMessages &&
          response?.error?.data?.message &&
          setErrorMessages({
            unmatched: [response?.error?.data?.message],
            statusCode: response?.error?.data?.statusCode,
          });
        setError(true);
        setIsError(true);
      }
      setLoading(false);
    }
  }, [response]);

  const handleChange = (e: string) => {
    let value = e.toUpperCase();
    value = value.replace(/[^A-Z0-9]/g, '');
    setPanNumber(value);
    setValue('panNumber', value);
  };

  return (
    <Row>
      <Col md={5}>
        <Input
          label="Pan Number"
          name="panNumber"
          placeholder="Pan Number"
          type="text"
          register={register}
          value={panNumber}
          required={hasValidationRules('panNumber', schema)}
          errors={errors}
          externalError={isInvalid ? 'Invalid Pan Number' : ''}
          disabled={
            isIdentityVerified || disabled || isDisabled || error || loading
          }
          onChange={handleChange}
          max={10}
        />
      </Col>
      {!isIdentityVerified && !isDisabled && (
        <Col md={5}>
          <Button
            disabled={disabled || isDisabled || error || loading}
            className="modal-btn mt-4"
            onClick={handleValidatePanCard}
          >
            {loading ? 'Validating..' : 'Validate'}
          </Button>
          {error && (
            <Button className="modal-btn mt-4" onClick={handleRetry}>
              Retry
            </Button>
          )}
        </Col>
      )}
    </Row>
  );
};

export default PanValidation;
