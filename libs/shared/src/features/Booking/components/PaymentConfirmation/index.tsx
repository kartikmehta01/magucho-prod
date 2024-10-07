'use client';

import {
  APPLICATION_ENDPOINTS,
  PaymentPageTimerConfiguration,
} from '@/constants';
import { Button, Container } from '@/React-Bootstrap';
import {
  CheckoutPriceOption,
  CheckoutReqBody,
  ResponseBooking,
} from '../../types';
import moment, { Moment } from 'moment';
import {
  setBookingInfo,
  setContactInfo,
  setPersistRazorpayOpenInstance,
  setSelectedSlot,
  setSlotScheduling,
} from '@/segments/booking.slice';
import { useAppDispatch, useAppSelector } from '@/hooks';
import {
  useAssetCheckoutMutation,
  useCancelBookingUserBeforePaymentMutation,
} from '@/service/bookingApi';
import { useCallback, useEffect, useRef, useState } from 'react';

import { AssestTypes } from '@/types';
import { BACK } from '@/assets/images';
import { BOOKING_VALIDATION } from '../../constant/booking.validation';
import BookingForm from './components/BookingForm';
import { CheckAvailabilityOptions } from '@/features/AssetDetails/types';
import GuidelinesInfo from './components/GuidelinesInfo';
import Icon from '@/components/Icon';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import LeftSection from './components/Sections/LeftSection';
import MessageModal from './components/MessageModal';
import RightSection from './components/Sections/RightSection';
import { useForm } from 'react-hook-form';
import useRazorpay from 'hooks/useRazorPay';
import useResponse from 'hooks/useResponse';
import { useRouter } from 'next/navigation';
import withAuth from 'hooks/withAuth';
import { yupResolver } from '@hookform/resolvers/yup';
import RetryModal from './components/RetryModal';

const PaymentConfirmation = () => {
  const {
    currentBooking,
    assetInfo,
    priceDetails,
    selectedSlot,
    bookingInfo,
    slotScheduling,
    contactInfo,
    slotPriceOptionSelected,
    availabilityResponse,
    persistRazorpayOpenInstance,
  } = useAppSelector((state) => state.bookingSlice);
  const { user } = useAppSelector((state) => state.loggedInUser);
  const [assetCheckout, response] = useAssetCheckoutMutation();
  const [bookingItem, setBookingItem] = useState<CheckoutReqBody>();
  const [show, setShow] = useState<boolean>(false);
  const dispatch = useAppDispatch();
  const [isResponse, setIsResponse] = useState<boolean>(false);

  const [isPaymentSuccess, setIsPaymentSuccess] = useState<boolean>(false);
  const handlePerisitRazorpayOpenInstance = useCallback((val: boolean) => {
    dispatch(setPersistRazorpayOpenInstance(val));
  }, []);
  const {
    razorpayInstanceOpenRef,
    paymentError,
    startPayment,
    handleClear,
    paymentResponse,
    setPaymentError,
  } = useRazorpay(
    persistRazorpayOpenInstance,
    handlePerisitRazorpayOpenInstance,
  );
  const [formattedTime, setFormattedTime] = useState<string>('');
  const intervalId = useRef<any>(null);
  const { isSuccess, data } = useResponse<ResponseBooking>({
    response,
    ShowErrorToast: true,
  });
  const [showRetry, setShowRetry] = useState<boolean>(false);

  const router = useRouter();

  const {
    register,
    setValue,
    getValues,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(BOOKING_VALIDATION),
    shouldFocusError: true,
  });
  const [cancelBookingBeforePayment, responseCancel] =
    useCancelBookingUserBeforePaymentMutation();
  const [startTheTime, setStartTheTime] = useState<boolean>(false);
  const onSubmitHandler = handleSubmit((bodyData) => {
    if (razorpayInstanceOpenRef.current === true) {
      return setShowRetry(true);
    }
    // Filter out keys with empty values
    const filteredBodyData = Object.fromEntries(
      Object.entries(bodyData).filter(
        ([_, value]) => value !== '' && value !== null && value !== undefined,
      ),
    );
    setBookingItem(filteredBodyData as CheckoutReqBody);
    if (bookingInfo?.bookingStartTime) {
      handleSetOptions(filteredBodyData as CheckoutReqBody);
    } else {
      assetCheckout(filteredBodyData as CheckoutReqBody);
    }
  });

  const appropriateOptions = useCallback(
    (options: CheckAvailabilityOptions[]) => {
      return options.map((item) => {
        let opt: CheckoutPriceOption = {
          priceOptionId: item.priceOptionId,
          quantity: item.quantity,
        };
        if (item.customPriceId) {
          opt = {
            ...opt,
            customPriceId: item.customPriceId,
          };
        }
        return opt;
      });
    },
    [availabilityResponse],
  );
  const handlePaymentSuccess = useCallback(() => {
    setShow(false);
    router.push(
      APPLICATION_ENDPOINTS.BOOKING_DETAILS.replace(
        ':slug',
        bookingInfo?.bookingNumber as string,
      ),
    );
    setTimeout(() => {
      clearTimerInterval();
      dispatch(setSelectedSlot(undefined));
      dispatch(setSlotScheduling(undefined));
      clearBookingInfo(false);
      handleClear();
    }, 1000);
  }, [show, bookingInfo]);

  const handleSetOptions = useCallback(
    (filteredBodyData?: CheckoutReqBody) => {
      if (bookingInfo?.orderId && (filteredBodyData || bookingItem)) {
        const newPersistedData = {
          ...bookingItem,
          ...filteredBodyData,
          ...bookingInfo,
          amount: availabilityResponse?.bookingAmount,
        };
        startPayment({ ...newPersistedData });
      }
    },
    [bookingInfo, bookingItem, availabilityResponse],
  );

  const handleRetry = useCallback(() => {
    setShow(false);
    handleSetOptions();
    setPaymentError(null);
  }, [bookingItem, bookingInfo]);

  useEffect(() => {
    if (
      assetInfo &&
      assetInfo.typeOfAsset === AssestTypes.PRODUCT &&
      !currentBooking
    ) {
      router.push('/');
    } else if (
      assetInfo &&
      assetInfo.typeOfAsset !== AssestTypes.PRODUCT &&
      (!selectedSlot ||
        !slotScheduling ||
        !slotPriceOptionSelected ||
        !availabilityResponse)
    ) {
      router.push('/');
    }
    if (
      selectedSlot &&
      slotScheduling &&
      slotPriceOptionSelected &&
      availabilityResponse
    ) {
      setValue('scheduleId', slotScheduling.id);
      setValue('slotId', selectedSlot.id);
      const checkoutOptions: CheckoutPriceOption[] = appropriateOptions(
        availabilityResponse.options,
      );
      setValue('options', checkoutOptions);
    }
  }, [
    currentBooking,
    selectedSlot,
    slotScheduling,
    slotPriceOptionSelected,
    availabilityResponse,
    assetInfo,
    router,
    setValue,
    appropriateOptions,
  ]);

  useEffect(() => {
    if (user) {
      setValue('email', user.email);
      setValue(
        'contactNumber',
        contactInfo
          ? (contactInfo.contactNumber ?? '')
          : (user.contactNumber ?? ''),
      );
      setValue(
        'billingFirstName',
        contactInfo ? (contactInfo?.billingFirstName ?? '') : user.firstName,
      );
      setValue(
        'billingLastName',
        contactInfo ? (contactInfo?.contactNumber ?? '') : user.lastName,
      );
    }
  }, [user]);

  useEffect(() => {
    if (assetInfo) {
      setValue('assetType', assetInfo.typeOfAsset);
      setValue('assetId', assetInfo.id);
    }
    setValue('billingCountry', 'India');
  }, [assetInfo]);

  const handleClearBooking = useCallback(() => {
    goBack(!isPaymentSuccess);
    setShow(false);
    clearBookingInfo(false);
    handleClear();
  }, [show, isPaymentSuccess]);

  const handleClose = useCallback(() => {
    setShow(false);
    handleClear();
    setPaymentError(null);
    if (formattedTime === '' && !bookingInfo?.orderId) {
      goBack(!isPaymentSuccess);
    }
  }, [formattedTime, isPaymentSuccess]);
  useEffect(() => {
    if (paymentError?.reason) {
      setIsPaymentSuccess(false);
      setShow(true);
      if (formattedTime === '') {
        clearBookingInfo();
      }
    }
  }, [paymentError]);

  useEffect(() => {
    if (paymentResponse?.razorpay_order_id) {
      setShow(true);
      setIsPaymentSuccess(true);
      clearTimerInterval();
    }
  }, [paymentResponse]);

  const clearBookingInfo = useCallback(
    (isOrderCancel: boolean = true) => {
      if (isOrderCancel && bookingInfo) {
        cancelBookingBeforePayment({ id: bookingInfo?.orderId });
      }
      dispatch(setBookingInfo(undefined));
    },
    [dispatch, bookingInfo],
  );

  useEffect(() => {
    if (isResponse && data) {
      const newData = { ...bookingItem, ...data }; // Using the previous state
      startPayment(newData);
      const currentTime = moment();
      const dataWithoutAmount = {
        ...bookingItem,
        bookingNumber: data.bookingNumber,
        orderId: data.orderId,
        pgOrderId: data?.pgOrderId,
        bookingStartTime: currentTime,
      };

      dispatch(setBookingInfo(dataWithoutAmount as ResponseBooking));
      setStartTheTime(true);
      setIsResponse(false);
    }
  }, [isResponse]);

  useEffect(() => {
    if (
      isSuccess &&
      data &&
      !isResponse &&
      bookingInfo?.bookingStartTime === undefined
    ) {
      setIsResponse(true);
    }
  }, [data, isSuccess]);

  const calculateTimeDifference = (
    startTime?: Moment,
    currentTime?: Moment,
  ) => {
    if (currentTime && startTime) {
      const duration = moment.duration(
        moment(currentTime).diff(moment(startTime)),
      );
      const remainingTime = moment
        .duration(
          PaymentPageTimerConfiguration.TIME,
          PaymentPageTimerConfiguration.UNIT as moment.DurationInputArg2,
        )
        .subtract(duration);
      const remainingMinutes = Math.max(
        0,
        Math.floor(remainingTime.asMinutes()),
      );
      const remainingSeconds = Math.max(
        0,
        Math.floor(remainingTime.asSeconds()),
      );

      // Check if the remaining time is not negative
      if (remainingMinutes > 0 || remainingSeconds > 0) {
        setFormattedTime(
          `${String(remainingMinutes).padStart(2, '0')}:${String(
            remainingSeconds % 60,
          ).padStart(2, '0')}`,
        );
      } else if (remainingMinutes <= 0 && remainingSeconds <= 0) {
        if (razorpayInstanceOpenRef.current === false) {
          clearBookingInfo();
        }
        setStartTheTime(false);
        setFormattedTime('');
      }
    }
  };
  const getCurrentTime = (): Moment => {
    const currentTime = moment();
    return currentTime;
  };
  useEffect(() => {
    if (bookingInfo && bookingInfo?.bookingStartTime) {
      setValue('contactNumber', bookingInfo.contactNumber);
      setValue('billingAddress1', bookingInfo.billingAddress1);
      setValue('billingAddress2', bookingInfo.billingAddress2);
      setValue('billingFirstName', bookingInfo.billingFirstName);
      setValue('billingLastName', bookingInfo.billingLastName);
      setValue('billingCity', bookingInfo.billingCity);
      setValue('billingPostalCode', bookingInfo.billingPostalCode);
      setValue('email', bookingInfo.email);
      setValue('isGift', bookingInfo.isGift);
      setValue('billingState', bookingInfo.billingState);
      setValue('countryCode', bookingInfo.countryCode);
      bookingInfo?.comment && setValue('comment', bookingInfo.comment);
      setStartTheTime(true);
    }
  }, [bookingInfo]);

  useEffect(() => {
    if (bookingInfo?.bookingStartTime) {
      setStartTheTime(true);
    } else if (!bookingInfo) {
      return () => {
        clearTimerInterval();
      };
    }
  }, [bookingInfo]);

  const startTimer = useCallback(() => {
    if (intervalId.current) {
      setStartTheTime(false);
      return;
    }

    intervalId.current = setInterval(() => {
      if (bookingInfo && bookingInfo.bookingStartTime) {
        calculateTimeDifference(bookingInfo.bookingStartTime, getCurrentTime());
      }
    }, 1000);
    return () => {
      setStartTheTime(false);
    };
  }, [bookingInfo]);

  const clearTimerInterval = useCallback(() => {
    clearInterval(intervalId.current);
    intervalId.current = null;
  }, []);
  useEffect(() => {
    if (contactInfo && !bookingInfo) {
      setValue('billingFirstName', contactInfo.billingFirstName);
      setValue('comment', contactInfo.comment);
      setValue('isGift', contactInfo.isGift);
      setValue('email', contactInfo?.email ?? '');
      setValue('contactNumber', contactInfo.contactNumber ?? '');
      setValue('billingLastName', contactInfo.billingLastName);
    }
  }, []);
  const handleSaveDetails = useCallback(
    (obj: { [key: string]: string | boolean }) => {
      const contactDetails = {
        billingFirstName:
          contactInfo?.billingFirstName ?? getValues('billingFirstName'),
        billingLastName:
          contactInfo?.billingLastName ?? getValues('billingLastName'),
        comment: contactInfo?.comment ?? getValues('comment'),
        isGift: contactInfo?.isGift ?? getValues('isGift'),
        contactNumber: contactInfo?.contactNumber ?? getValues('contactNumber'),
        email: contactInfo?.email ?? getValues('email'),
        addressId: contactInfo?.addressId ?? undefined,
        ...obj,
      };
      dispatch(setContactInfo(contactDetails));
    },
    [getValues, contactInfo],
  );
  const onManualCancel = useCallback(() => {
    setShow(false);
    clearBookingInfo();
    handleClear();
    setStartTheTime(false);
    setFormattedTime('');
  }, [clearBookingInfo]);

  const goBack = useCallback(
    (edit?: boolean) => {
      const isEdit = edit === undefined ? true : edit;
      if (assetInfo && assetInfo.typeOfAsset) {
        let url = '';
        if (assetInfo.typeOfAsset === AssestTypes.PRODUCT) {
          url = APPLICATION_ENDPOINTS.PRODUCT_DETAILS.replace(
            ':slug',
            assetInfo.slug,
          );
        } else if (assetInfo.typeOfAsset === AssestTypes.EXPERIENCE) {
          url = APPLICATION_ENDPOINTS.EXPERIENCE_DETAILS.replace(
            ':slug',
            assetInfo.slug,
          );
        } else {
          url = APPLICATION_ENDPOINTS.TRAINING_DETAILS.replace(
            ':slug',
            assetInfo.slug,
          );
        }
        if (url) {
          router.push(`${url}?edit=${isEdit}`);
        }
      }
    },
    [assetInfo],
  );

  useEffect(() => {
    if (startTheTime) {
      startTimer();
    } else {
      clearTimerInterval();
    }

    return () => {
      clearTimerInterval();
    };
  }, [startTheTime, startTimer, clearTimerInterval]);

  const handlePageClose = useCallback(
    (e: any) => {
      e?.preventDefault();
      if (isPaymentSuccess) {
        clearBookingInfo(false);
      } else {
        clearBookingInfo();
      }
      clearTimerInterval();
      dispatch(setSelectedSlot(undefined));
      dispatch(setSlotScheduling(undefined));
    },
    [clearBookingInfo, clearTimerInterval, dispatch, isPaymentSuccess],
  );
  const handleDuplicateTab = useCallback(
    (e: any) => {
      e?.preventDefault();
      clearBookingInfo(false);
      clearTimerInterval();
      goBack(false);
    },
    [clearBookingInfo, clearTimerInterval, dispatch, goBack],
  );

  useEffect(() => {
    window.addEventListener('beforeunload', handlePageClose);
    return () => {
      window.removeEventListener('beforeunload', handlePageClose);
    };
  }, [handlePageClose]);
  return (
    <>
      <Container>
        <h1 className="back-btn-title">
          <button className="btn btn-back" onClick={() => goBack(false)}>
            <ImageWithPlaceholder
              src={BACK}
              alt="back"
              width={20}
              height={20}
              className="back-btn"
            />
          </button>
          Confirm And Pay
        </h1>
      </Container>
      <Container>
        <div className="detail-container">
          {/* detail left */}
          <div className="detail-left">
            <LeftSection
              isEditable={!bookingInfo?.email}
              availabilityResponse={availabilityResponse}
              currentBooking={currentBooking}
              goBack={goBack}
            />
            <BookingForm
              handleSaveDetails={handleSaveDetails}
              register={register}
              addressId={contactInfo?.addressId}
              errors={errors}
              bookingInfo={bookingInfo}
              schema={BOOKING_VALIDATION}
              setValue={setValue}
            />
            <GuidelinesInfo
              child={
                <>
                  {bookingInfo?.bookingStartTime && formattedTime ? (
                    <span className="booking-timer">
                      <Icon name="timer" height={16} width={16} />
                      {formattedTime ?? '00:00'}
                    </span>
                  ) : (
                    ''
                  )}
                  <Button
                    disabled={response?.isLoading}
                    variant="primary w-100"
                    onClick={() => {
                      onSubmitHandler();
                    }}
                  >
                    {response?.isLoading ? 'loading...' : 'Book Now'}
                  </Button>
                </>
              }
            />
          </div>
          {/* End left */}
          <RightSection
            assetInfo={assetInfo}
            priceDetails={priceDetails}
            availabilityResponse={availabilityResponse}
          />
          {/* detail right */}
        </div>
        <RetryModal
          show={showRetry}
          handleClose={(e?: any) => handleDuplicateTab(e)}
        />
        <MessageModal
          isRetry={!formattedTime ? false : bookingInfo?.orderId ? true : false}
          isCancel={
            !formattedTime ? false : bookingInfo?.orderId ? true : false
          }
          show={show}
          onCancel={onManualCancel}
          handlePaymentSuccess={handlePaymentSuccess}
          paymentError={paymentError}
          isPaymentSuccess={isPaymentSuccess}
          handleClearBooking={handleClearBooking}
          handleClose={handleClose}
          handleRetry={handleRetry}
          bookingNumber={bookingInfo?.bookingNumber}
          paymentResponse={paymentResponse}
        />
      </Container>
    </>
  );
};

export default withAuth(PaymentConfirmation);
