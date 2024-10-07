import { Badge, Button, Form, Modal } from '@/React-Bootstrap';
import { KycStep, KycType } from '@/features/vendor/ProfileInfo/types';
import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';

import CustomImage from 'elements/ImageWithPlaceholder';
import { DeleteKey } from 'lib/helper/functional';
import Input from '@/elements/Input';
import { KEYBOAD_BAKCSPACE } from '@/assets/images';
import { VERIFIED } from '@/assets/images';
import { setCurrentUser } from '@/segments/loggedInUser.Slice';
import { showToast } from '@/toast';
import { useValidatePhoneNumberMutation } from '@/service/vendorApiServices/kycManagement';

export interface ContactVerificationProps {
  disabled?: boolean;
  value: string | number;
  handleChange?: (val?: any) => void;
  timer?: number;
  isVerified?: boolean;
  isProfileUpdate?: boolean;
  customClassName?: string;
  phoneVerifyUrl?: string;
  isOnlyForPhoneVerification?: boolean;
  setVerificationId?: (val: string) => void;
  handlePhoneVerifySuccess?: (val: string) => void;
  setVerified?: (val: boolean) => void;
}

const ContactVerification = memo(
  ({
    timer = 30,
    value,
    isVerified,
    customClassName,
    isOnlyForPhoneVerification,
    setVerified,
    phoneVerifyUrl,
    isProfileUpdate,
    disabled,
    setVerificationId,
    handlePhoneVerifySuccess,
  }: ContactVerificationProps) => {
    const [show, setShow] = useState<boolean>(false);

    const [otp, setOtp] = useState<string>('');
    const [verify, response] = useValidatePhoneNumberMutation();
    const [seconds, setSeconds] = useState(timer);
    const [time, setTime] = useState<string>('');
    const [activeStep, setActiveStep] = useState<string | KycStep>('');
    const timerIntervalRef = useRef<NodeJS.Timer | undefined>();
    const { user } = useAppSelector((state) => state.loggedInUser);
    const dispatch = useAppDispatch();
    const generatePhoneOtp = useCallback(() => {
      const bodyData = {
        kycType: KycType.PHONE,
        kycStep: KycStep.GENERATE_OTP,
      };
      if (isOnlyForPhoneVerification) {
        DeleteKey(bodyData, 'kycType');
      }
      if (value && phoneVerifyUrl) {
        verify({
          url: phoneVerifyUrl,
          idNumber: value,
          ...bodyData,
        });
        setActiveStep(KycStep.GENERATE_OTP);
      }
    }, [value, phoneVerifyUrl]);
    const verifyOtp = useCallback(() => {
      const bodyData = {
        kycType: KycType.PHONE,
        kycStep: KycStep.VALIDATE,
        otp: otp,
      };
      if (isOnlyForPhoneVerification) {
        DeleteKey(bodyData, 'kycType');
      }
      if (otp && phoneVerifyUrl) {
        verify({
          ...bodyData,
          url: phoneVerifyUrl,
          idNumber: value,
        });
        setActiveStep(KycStep.VALIDATE);
      }
    }, [otp, phoneVerifyUrl, value]);

    useEffect(() => {
      if (response.isError) {
        if ('data' in response?.error) {
          if (activeStep === KycStep.GENERATE_OTP) {
            showToast(response?.error?.data?.message, 'error', {
              toastId: 'phone_error',
            });
            return;
          }
          showToast(response?.error?.data?.message, 'error', {
            toastId: 'phone_error',
          });
          // handleReset();
        }
      }
      if (response.isSuccess) {
        if (response?.data.data?.idNumber && handlePhoneVerifySuccess) {
          handlePhoneVerifySuccess(response?.data.data?.idNumber);
        }
        if (activeStep === KycStep.GENERATE_OTP) {
          setShow(true);
          showToast(response?.data?.message, 'success', {
            toastId: 'phone_scuccess',
          });
          return;
        }
        showToast(response?.data?.data?.message, 'success', {
          toastId: 'phone_scuccess',
        });
        if (setVerified) {
          setVerified(true);
        }
        if (setVerificationId) {
          setVerificationId(response?.data?.data?.verificationId);
        }
        if (isProfileUpdate) {
          dispatch(
            setCurrentUser({
              ...user,
              isPhoneVerified: true,
              contactNumber: value as string,
            }),
          );
        }
        handleReset();
        if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      }
    }, [response]);
    function formatTime(seconds: number) {
      if (typeof seconds !== 'number' || seconds < 0) {
        return '0';
      }

      const minutes = Math.floor(seconds / 60);
      const remainingSeconds = seconds % 60;

      const formattedTime = `${String(minutes).padStart(2, '0')}:${String(
        remainingSeconds,
      ).padStart(2, '0')}`;
      return formattedTime;
    }
    const startTimer = useCallback(() => {
      if (show) {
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
    }, [show]);

    const handleReset = () => {
      clearInterval(timerIntervalRef.current);
      setSeconds(timer); // Reset seconds to the initial value
      setTime(formatTime(timer)); // Reset time to the initial formatted value
      setShow(false);
    };

    const handleRestartTimer = () => {
      const bodyData = {
        kycType: KycType.PHONE,
        kycStep: KycStep.GENERATE_OTP,
      };
      clearInterval(timerIntervalRef.current); // Clear the previous interval
      setSeconds(timer);
      startTimer();
      if (isOnlyForPhoneVerification) {
        DeleteKey(bodyData, 'kycType');
      }
      if (phoneVerifyUrl) {
        verify({
          url: phoneVerifyUrl,
          ...bodyData,
          idNumber: value,
        });
      }
      setActiveStep(KycStep.GENERATE_OTP);
    };

    useEffect(() => {
      if (show) {
        startTimer(); // Call startTimer directly
      } else {
        handleReset();
      }

      // Cleanup the timer when the component unmounts
      return () => {
        clearInterval(timerIntervalRef.current);
      };
    }, [show, startTimer]);

    useEffect(() => {
      if (seconds >= 0) {
        setTime(formatTime(seconds));
      }
    }, [seconds]);
    return value &&
      typeof value === 'string' &&
      value?.length === 10 &&
      isVerified === false ? (
      <>
        {!disabled && (
          <Badge
            bg="danger"
            onClick={generatePhoneOtp}
            className={`c-pointer ${customClassName}`}
          >
            Verify
            <CustomImage
              src={KEYBOAD_BAKCSPACE}
              alt="Verify"
              width={20}
              height={15}
              className="arrow-right"
            />
          </Badge>
        )}

        <div>
          <Modal show={show} onHide={() => handleReset()}>
            <Modal.Header closeButton>
              <Modal.Title className="mb-0">OTP Verification</Modal.Title>
            </Modal.Header>

            <Modal.Body>
              <Input
                label={'Verify OTP'}
                onChange={(e: string) => setOtp(e)}
                name=""
                placeholder="Enter OTP"
                type="text"
                required={true}
              />

              <Form.Label>
                <Button variant="link" className="edit-btn">
                  Time Remaining : {time}
                </Button>
                <Button
                  style={{
                    textDecoration: 'underline',
                    marginLeft: '20px',
                    color: seconds > 0 ? 'gray' : 'red',
                    border: 'none',
                  }}
                  disabled={seconds > 0}
                  variant={'link'}
                  className="edit-btn"
                  onClick={handleRestartTimer}
                >
                  Resend OTP
                </Button>
              </Form.Label>
            </Modal.Body>
            <Modal.Footer>
              <Button
                disabled={response?.isLoading ?? false}
                className="modal-btn"
                onClick={verifyOtp}
              >
                Verify
              </Button>
            </Modal.Footer>
          </Modal>
        </div>
      </>
    ) : isVerified ? (
      <Badge bg="success">
        <CustomImage src={VERIFIED} alt="Verified" width={13} height={13} />
        VERIFIED
      </Badge>
    ) : (
      ''
    );
  },
);

export default ContactVerification;
