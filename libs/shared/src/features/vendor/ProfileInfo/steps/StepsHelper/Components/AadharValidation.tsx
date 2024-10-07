import {
  AddressInfoMessage,
  ErrorMessageType,
  KycStep,
  KycType,
  ValidationType,
} from '../../../types';
import { formatTime, hasValidationRules } from 'lib/helper/functional';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  useGetAadhaarOtpMutation,
  useValidateAadhaarMutation,
} from '@/service/vendorApiServices/kycManagement';

import { Button } from '@/React-Bootstrap';
import { Form } from '@/React-Bootstrap';
import Input from '@/elements/Input';
import { ROLES } from '@/features/authentication/types';
import { VALIDATION_MESSAGES } from 'constants/message';
import { showToast } from '@/toast';
import { testAadhaar } from '../../../constants';

interface AadharValidationPropsType extends ValidationType {
  setIsIdentityVerified?: (value: boolean) => void;
  setIsAddressVerified?: (value: boolean) => void;
  isIdentityVerified?: boolean;
  isAddressVerified?: boolean;
  setErrorMessages: (value: ErrorMessageType | null) => void;
  setValue: any;
  schema: any;
  getValues: any;
  url: string;
  setIsError: (value: boolean) => void;
  setSuccessMessages?: (message: AddressInfoMessage) => void;
  setDisableDocChange?(bool: boolean): void;
  isConsentRequired?: boolean;
  isConfirm?: React.MutableRefObject<boolean>;
  timer?: number;
  role?: ROLES;
}
const AadharValidation = ({
  register,
  errors,
  setErrorMessages,
  setSuccessMessages,
  setIsIdentityVerified,
  setIsAddressVerified,
  isIdentityVerified,
  isAddressVerified,
  setValue,
  setIsError,
  url,
  role,
  timer = 30,
  schema,
  getValues,
  isConsentRequired = false,
  isConfirm,
  setDisableDocChange,
}: AadharValidationPropsType) => {
  const [aadhaar, setAadhaar] = useState<string>(
    getValues('aadhaarNumber') ?? '',
  );
  const [getOtp, responseOtp] = useGetAadhaarOtpMutation();
  const [validateAadhaar, response] = useValidateAadhaarMutation();
  const [otp, setOtp] = useState<string>('');
  const [isOtp, setIsOtp] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);
  const [externalErrorMessage, setExternalErrorMessage] = useState<string>('');
  const [requestId, serRequestId] = useState<string>('');
  const [loadingOtpCall, setLoadingOtpCall] = useState<boolean>(false);
  const [loadingValidateCall, setLoadingValidateCall] =
    useState<boolean>(false);
  const handleValidateAdhaar = useCallback(async () => {
    const body = {
      kycType: KycType.AADHAAR,
      kycStep: KycStep.VALIDATE,
      otp,
      clientId: requestId,
    };
    if (otp) {
      setLoadingValidateCall(true);
      setDisableDocChange && setDisableDocChange(true);
      validateAadhaar({ ...body, url });
    }
  }, [otp, requestId, url]);
  const [seconds, setSeconds] = useState(timer);
  const [time, setTime] = useState<string>('');
  const timerIntervalRef = useRef<NodeJS.Timer | undefined>();

  const handleRetry = useCallback(() => {
    setLoadingOtpCall(false);
    setLoadingValidateCall(false);
    setDisableDocChange && setDisableDocChange(false);
    setIsOtp(false);
    setAadhaar('');
    setOtp('');
    setIsError(false);
    setError(false);
    setExternalErrorMessage('');
    setValue('aadhaarNumber', '');
    setValue('otpAadhaar', '');
  }, []);
  useEffect(() => {
    handleRetry();
  }, []);

  const handleGetOtp = useCallback(() => {
    setOtp('');
    setIsError(false);
    const body = {
      kycType: KycType.AADHAAR,
      kycStep: KycStep.GENERATE_OTP,
      idNumber: aadhaar,
    };
    if (aadhaar?.length && testAadhaar(aadhaar)) {
      if (isConsentRequired && !isConfirm?.current) {
        setExternalErrorMessage(VALIDATION_MESSAGES.CONSENT_IS_REQUIRED);
        return;
      }
      setLoadingOtpCall(true);
      setDisableDocChange && setDisableDocChange(true);
      getOtp({ ...body, url });
      setValue('aadhaarNumber', aadhaar);
      setValue('otpAadhaar', '');
      setExternalErrorMessage('');
    } else {
      setExternalErrorMessage(VALIDATION_MESSAGES.INVALID_ADDHAR_NUMBER);
    }
  }, [aadhaar, otp]);

  useEffect(() => {
    if (response.isSuccess && setIsIdentityVerified && setIsAddressVerified) {
      if (response?.data?.data?.isValidated) {
        setIsOtp(false);
        showToast(response?.data?.message, 'success');
        if (setSuccessMessages)
          setSuccessMessages(response?.data?.data?.data?.address);
        setIsIdentityVerified(response?.data?.data?.isValidated ?? false);
        setIsAddressVerified(response?.data?.data?.isValidated ?? false);
        setError(true);
      } else if (setErrorMessages) {
        setIsOtp(true);
        setErrorMessages({ ...response?.data?.data });
        setError(true);
      }
      setDisableDocChange && setDisableDocChange(false);
    }
    if (response.isSuccess) {
      setLoadingValidateCall(false);
    }
    if (response.isError) {
      if (response?.error && 'data' in response.error) {
        showToast(response?.error?.data?.message, 'error');
        setIsOtp(true);
        setErrorMessages &&
          response?.error?.data?.message &&
          setErrorMessages({
            unmatched: [response?.error?.data?.message],
            statusCode: response?.error?.data?.statusCode,
          });
        setError(true);
      }
      setLoadingValidateCall(false);
      setDisableDocChange && setDisableDocChange(false);
    }
  }, [response]);
  const handleRestartTimer = useCallback(() => {
    clearInterval(timerIntervalRef.current); // Clear the previous interval
    setSeconds(timer);
    startTimer();
  }, [timerIntervalRef, timer]);
  const startTimer = useCallback(() => {
    if (timerIntervalRef) {
      timerIntervalRef.current = setInterval(() => {
        setSeconds((prevSeconds) => {
          if (prevSeconds <= 0) {
            clearInterval(timerIntervalRef.current);
            return 0; // Set the duration to zero at the end
          }
          return prevSeconds - 1;
        });
      }, 1000);
    }

    return undefined;
  }, [aadhaar]);

  useEffect(() => {
    if (seconds >= 0) {
      setTime(formatTime(seconds));
    }
  }, [seconds]);
  useEffect(() => {
    if (responseOtp.isSuccess) {
      if (
        responseOtp?.data?.data?.data?.otpSentStatus ||
        responseOtp?.data?.data?.otpSentStatus
      ) {
        showToast('OTP sent', 'success');
        serRequestId(
          responseOtp?.data?.data?.requestId ||
            responseOtp?.data?.data?.data?.requestId,
        );
        setIsOtp(true);
        handleRestartTimer();
        setError(false);
      }
      setLoadingOtpCall(false);
      setDisableDocChange && setDisableDocChange(false);
    }
    if (responseOtp.isError) {
      if (responseOtp?.error && 'data' in responseOtp.error) {
        showToast(responseOtp?.error?.data?.message, 'error');
        setErrorMessages &&
          responseOtp?.error?.data?.message &&
          setErrorMessages({
            unmatched: [responseOtp?.error?.data?.message],
            statusCode: responseOtp?.error?.data?.statusCode,
          });
        setError(true);
      }
      setLoadingOtpCall(false);
      setDisableDocChange && setDisableDocChange(false);
    }
  }, [responseOtp]);

  const handleChange = (e: string) => {
    let value = e;
    value = value.replace(/[^0-9]/g, '');
    setAadhaar(value);
    setValue('aadhaarNumber', value);
  };
  return (
    <div>
      <div className={`${role === ROLES.user ? '' : 'input-with-btn'}`}>
        <Input
          label="Adhaar Number"
          name="aadhaarNumber"
          placeholder="Adhaar Number"
          type="text"
          register={register}
          errors={errors}
          min={12}
          externalError={externalErrorMessage}
          max={12}
          disabled={
            isOtp ||
            loadingOtpCall ||
            loadingValidateCall ||
            (isIdentityVerified && isAddressVerified)
          }
          value={aadhaar}
          onChange={handleChange}
          required={hasValidationRules('aadhaarNumber', schema)}
        />
        {!isOtp && (
          <Button
            disabled={
              (isIdentityVerified && isAddressVerified) || loadingOtpCall
            }
            className={role === ROLES.user ? 'user-btn' : 'modal-btn'}
            onClick={handleGetOtp}
          >
            {loadingOtpCall ? 'Sending...' : 'Send OTP'}
          </Button>
        )}
      </div>

      {isOtp && (
        <>
          <Input
            label="OTP"
            name="otpAadhaar"
            placeholder="OTP"
            type="text"
            className="mb-1"
            disabled={error || loadingValidateCall || loadingOtpCall}
            register={register}
            errors={errors}
            onChange={(e: string) => setOtp(e)}
            required={hasValidationRules('otpAadhaar', schema)}
          />
          {!error && (
            <div>
              <Form.Label>
                <Button variant="link" className="edit-btn">
                  Time Remaining : {time}
                </Button>
              </Form.Label>
            </div>
          )}
          <Button
            disabled={error || loadingValidateCall || loadingOtpCall}
            className={role === ROLES.user ? 'user-btn' : 'modal-btn'}
            onClick={handleValidateAdhaar}
          >
            {loadingValidateCall ? 'Validating...' : 'Validate OTP'}
          </Button>
          {!error && (
            <Button
              disabled={seconds > 0 || loadingValidateCall || loadingOtpCall}
              className={role === ROLES.user ? 'user-btn mrg-lt' : 'modal-btn'}
              onClick={handleGetOtp}
            >
              Resend OTP
            </Button>
          )}

          {error && (
            <Button
              className={role === ROLES.user ? 'user-btn mrg-lt' : 'modal-btn'}
              onClick={() => handleRetry()}
            >
              Retry
            </Button>
          )}
        </>
      )}
    </div>
  );
};

export default AadharValidation;
