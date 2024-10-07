import { useCallback, useEffect, useMemo } from 'react';

import { BookingStatus } from '../../types';
import DropDown from '../../BookingInfo/UserBookingInfo/DropDown';
import LoadingSpinner from '@/components/LoadingSpinner';
import RefundInfoTable from './RefundInfoTable';
import RefundInfoView from './RefundInfoView';
import { useGetAllRefundsMutation } from '@/service/bookingApi';

const RefundInfoSummaryUser = ({
  bookingNumber,
  bookingAmount,
  status,
}: {
  bookingNumber: string;
  bookingAmount: number;
  status: BookingStatus;
}) => {
  const [getAllRefunds, response] = useGetAllRefundsMutation();

  // const refetchBookingRefund = useCallback(() => {
  //   if (bookingNumber) {
  //     getAllRefunds({
  //       where: JSON.stringify({ bookingNumber }),
  //     });
  //   }
  // }, [bookingNumber]);

  useEffect(() => {
    if (bookingNumber) {
      getAllRefunds({
        where: JSON.stringify({ bookingNumber }),
      });
    }
  }, [bookingNumber, status]);

  const list = useMemo(() => response?.data?.data, [response]);

  if (list && list.length > 0) {
    return (
      <DropDown
        label={'View Refund Details'}
        // refetch={refetchBookingRefund}
        children={
          response.isLoading ? (
            <LoadingSpinner extraClass="listing-spinner" />
          ) : (
            <>
              <div className="invoice-section top-full-section filter-box full-width">
                {list && (
                  <RefundInfoView bookingAmount={bookingAmount} data={list} />
                )}
              </div>
              <div className="table-scroll-screen">
                <RefundInfoTable isLoading={response?.isLoading} rows={list} />
              </div>
            </>
          )
        }
      />
    );
  }
};

export default RefundInfoSummaryUser;
