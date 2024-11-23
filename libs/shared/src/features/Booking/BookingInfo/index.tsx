'use client';

import { BookedAssetResp, BookingStatus, RefundRequest } from '../types';
import BookingSummary, { BookingTabsEnum } from './BookingSummary';

import { ADMIN_ENDPOINTS } from 'constants/endpoints';
import { AssestTypes } from '@/types';
import BookingCertificateTable from '../CertificateManagement/BookingCertificateTable';
import BookingDeatils from './BookingDetails';
import BookingRefundTable from '../BookingRefund/BookingRefundTable';
import BookingRefunds from '../BookingRefund';
import BookingStatusRenderer from './BookingDetails/BookingStatusRenderer';
import { ROLES } from '@/features/authentication/types';
import TabberWithTitles from '@/components/TabberWithTitles';
import { useMemo } from 'react';
import BookingFeedback from '../BookingFeedback';

const BookingInfo = ({
  role,
  bookingItem,
  bookingDetailsId,
}: {
  role: ROLES;
  bookingItem: BookedAssetResp;
  bookingDetailsId?: string;
}) => {
  const tabs = useMemo(
    () => [
      {
        label: 'Details',
        id: BookingTabsEnum.Details,
        render: (): React.ReactNode => {
          return <BookingDeatils bookingItem={bookingItem} role={role} />;
        },
      },
      {
        label: 'Summary',
        id: BookingTabsEnum.Summary,
        render: (): React.ReactNode => {
          return <BookingSummary role={role} bookingItem={bookingItem} />;
        },
      },
      {
        label: 'Feedback',
        id: BookingTabsEnum.FEEDBACK,
        render: (): React.ReactNode => {
          return <BookingFeedback bookingItem={bookingItem} />;
        },
      },
      {
        label: 'Issue & Disputes',
        id: BookingTabsEnum.DISPUTE_RESOLUTION,
        render: (): React.ReactNode => {
          return (
            <BookingRefunds
              bookingDetailsId={bookingDetailsId}
              bookingItem={bookingItem}
              role={role}
            />
          );
        },
      },
      {
        label: 'Refunds',
        id: BookingTabsEnum.Refunds,
        render: (): React.ReactNode => {
          return (
            <BookingRefundTable
              bookingNumber={bookingItem.bookingNumber}
              role={role}
            />
          );
        },
      },
      {
        label: 'Certificates',
        id: BookingTabsEnum.Certificates,
        isVisible:
          bookingItem.status === BookingStatus.COMPLETED &&
          bookingItem?.assetType === AssestTypes.TRAINING,
        render: (): React.ReactNode => {
          return (
            <BookingCertificateTable
              assetType={bookingItem.assetType}
              bookingId={bookingItem?.id}
              role={role}
            />
          );
        },
      },
    ],
    [bookingItem, role, bookingDetailsId],
  );

  if (bookingItem?.bookingNumber) {
    return (
      <TabberWithTitles
        id="bookingManagmanet"
        defaultActiveKey={BookingTabsEnum.Details}
        baseLink={`${ADMIN_ENDPOINTS.BOOKINGS}/${bookingItem.bookingNumber}`}
        tabs={tabs}
        infoText={undefined}
        header={
          <BookingStatusRenderer
            paymentStatus={bookingItem?.paymentStatus}
            status={bookingItem?.status}
            bookingId={bookingItem.bookingNumber}
          />
        }
      />
    );
  }
  return null;
};

export default BookingInfo;
