import { useCallback, useRef, useState } from 'react';

import { RazorPayMessages } from '@/constants';

export interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

export interface RazorpayErrorResponse {
  error: {
    code: string;
    description: string;
    source: string;
    step: string;
    reason: string;
    metadata: {
      payment_id: string;
      order_id: string;
    };
  };
}
export interface RazorpayError {
  code?: string;
  description?: string;
  source?: string;
  step?: string;
  reason: string;
  metadata?: {
    payment_id: string;
    order_id: string;
  };
}
declare global {
  interface Window {
    Razorpay: any;
  }
}

const useRazorpay = (
  persistRazorpayOpenInstance: boolean,
  handlePerisitRazorpayOpenInstance: (val: boolean) => void,
) => {
  const [paymentResponse, setPaymentResponse] =
    useState<RazorpayResponse | null>(null);
  const [paymentError, setPaymentError] = useState<RazorpayError | null>(null);
  const razorpayInstanceOpenRef = useRef<boolean>(
    persistRazorpayOpenInstance ?? false,
  );
  const razorPayInstance = useRef<any>(undefined);

  const handleClear = useCallback(() => {
    setPaymentError(null);
    setPaymentResponse(null);
  }, []);

  const handlePaymentFailure = useCallback(
    (response: RazorpayErrorResponse) => {
      try {
        if (response.error) {
          setPaymentError(response.error);
          razorpayInstanceOpenRef.current = false;
          handlePerisitRazorpayOpenInstance(false);
          razorPayInstance.current = null;
          razorPayInstance.current?.close();
          document.body.style.overflow = 'auto';
        }
      } catch (err) {
        console.error('err', err);
      }
    },
    [razorpayInstanceOpenRef, razorPayInstance],
  );

  const startPayment = useCallback(
    (data: any) => {
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY,
        currency: 'INR',
        amount: data?.amount,
        name: RazorPayMessages.COMPANY_NAME,
        description: data?.description,
        order_id: data?.pgOrderId,
        prefill: {
          name: data?.billingFirstName + ' ' + data?.billingLastName,
          email: data?.email,
          // contact: data?.countryCode + ' ' + data?.contactNumber,
        },
        retry: {
          enabled: false,
        },
        redirect: false,
        handler: async function (response: RazorpayResponse) {
          try {
            setPaymentResponse(response);
            document.body.style.overflow = 'auto';
          } catch (err) {
            console.error('err', err);
          }
        },
        modal: {
          confirm_close: true,
          ondismiss: async (reason: any) => {
            try {
              if (reason === undefined) {
                setPaymentError(RazorPayMessages.CANCEL);
              } else if (reason === 'timeout') {
                setPaymentError(RazorPayMessages.TIMEOUT);
              }
              razorpayInstanceOpenRef.current = false;
              handlePerisitRazorpayOpenInstance(false);
              document.body.style.overflow = 'auto';
            } catch (err) {
              console.error('err', err);
            }
          },
        },
        timeout: RazorPayMessages.TIME,
      };

      if (data && data?.bookingNumber) {
        const rzp = new window.Razorpay(options);
        razorPayInstance.current = rzp;
        razorPayInstance.current.on('payment.failed', handlePaymentFailure);
        razorPayInstance.current.open();
        razorpayInstanceOpenRef.current = true;
        handlePerisitRazorpayOpenInstance(true);
      }
    },
    [handlePaymentFailure],
  );

  return {
    paymentResponse,
    paymentError,
    startPayment,
    handleClear,
    setPaymentError,
    setPaymentResponse,
    razorpayInstanceOpenRef,
  };
};
export default useRazorpay;
