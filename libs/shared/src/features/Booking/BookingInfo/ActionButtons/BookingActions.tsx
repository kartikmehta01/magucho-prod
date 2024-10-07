'use client';

import {
  BookingActions,
  BookingStatus,
  BookingStatusChangeBody,
  BookingStatusMasterData,
} from '../../types';
import { VendorBookingActions, getIdFromStatus } from '../../constant/static';
import { useCallback, useState } from 'react';
import {
  useGetBookingMasterDataQuery,
  useUpdateBookingStatusMutation,
} from '@/service/bookingApi';

import ActionModal from '../../BookingsTable/Modals/ActionModal';
import { AssestTypes } from '@/types';
import { BOOKING_ACTIONS_MODAL_CONTENT } from '../../constant/message';
import { Button } from '@/React-Bootstrap';
import { useCreateCertificateMutation } from '@/service/certificateApi';
import useResponse from 'hooks/useResponse';

interface IBookingDetailsActions {
  status: string;
  bookingId: string;
  className?: string;
  assetType?: AssestTypes;
  setRefetch?: () => void;
}
const BookingDetailsActions = ({
  status,
  bookingId,
  className,
  assetType,
}: IBookingDetailsActions) => {
  const [show, setShow] = useState<boolean>(false);
  const [title, setTitle] = useState<string>('');
  const [action, setAction] = useState<BookingActions>(BookingActions.NONE);
  const [content, setContent] = useState<string>('');
  const handleDetails = (action: BookingActions) => {
    setAction(action);
    switch (action) {
      case BookingActions.NONE:
        break;
      case BookingActions.STARTED:
        setTitle(BOOKING_ACTIONS_MODAL_CONTENT.STARTED.title);
        setContent(BOOKING_ACTIONS_MODAL_CONTENT.STARTED.content);
        break;
      case BookingActions.COMPLETED:
        setTitle(BOOKING_ACTIONS_MODAL_CONTENT.COMPLETED.title);
        setContent(BOOKING_ACTIONS_MODAL_CONTENT.COMPLETED.content);
        break;
      case BookingActions.GENERATE_CERTIFICATE:
        setTitle(BOOKING_ACTIONS_MODAL_CONTENT.GENERATE_CERTIFICATE.title);
        setContent(BOOKING_ACTIONS_MODAL_CONTENT.GENERATE_CERTIFICATE.content);
        break;
      default:
        break;
    }
    setShow(true);
  };

  const [generateCertificate, responseCertificate] =
    useCreateCertificateMutation();
  const { data: masterData } = useGetBookingMasterDataQuery({});
  const [updateBookingStatus, responseUpdateBooking] =
    useUpdateBookingStatusMutation();
  const onClose = useCallback(() => {
    setShow(false);
  }, []);
  const handleStatusUpdateCallback = useCallback(() => {
    onClose();
    setAction(BookingActions.NONE);
  }, []);
  const { isLoading: isLoadingGenerateCertifcate } = useResponse({
    response: responseCertificate,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleStatusUpdateCallback,
  });
  useResponse({
    response: responseUpdateBooking,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleStatusUpdateCallback,
  });
  const handleAction = useCallback(
    (bookingStatusBody?: BookingStatusChangeBody) => {
      if (
        status === BookingActions.COMPLETED &&
        assetType === AssestTypes.TRAINING
      ) {
        generateCertificate({
          isPublic: true,
          isDownloadable: true,
          bookingId: bookingId,
          remarks: bookingStatusBody?.remarks,
          fullName: bookingStatusBody?.fullName,
        });
        return;
      }
      updateBookingStatus({
        id: bookingId,
        bookingStatusId: getIdFromStatus(
          masterData as BookingStatusMasterData[],
          status === BookingStatus.CONFIRMED
            ? BookingActions.STARTED
            : BookingActions.COMPLETED,
        ),
        remarks: bookingStatusBody?.remarks,
        notify: bookingStatusBody?.notify ?? false,
      });
    },
    [bookingId, masterData, status],
  );
  if (status === BookingStatus.CANCELLED) {
    return null;
  }
  if (
    !(
      status === BookingStatus.COMPLETED && assetType === AssestTypes.EXPERIENCE
    )
  ) {
    return (
      <>
        <Button
          className={className}
          variant="outline-primary"
          onClick={() => {
            handleDetails(
              status === BookingStatus.CONFIRMED
                ? BookingActions.STARTED
                : status === BookingStatus.COMPLETED
                  ? BookingActions.GENERATE_CERTIFICATE
                  : BookingActions.COMPLETED,
            );
          }}
        >
          {status === BookingStatus.COMPLETED
            ? 'Generate Certificate'
            : `Mark As ${
                status === BookingStatus.CONFIRMED
                  ? VendorBookingActions.STARTED
                  : VendorBookingActions.COMPLETED
              }`}
        </Button>

        <ActionModal
          isLoading={
            isLoadingGenerateCertifcate || responseUpdateBooking?.isLoading
          }
          isCertificateModal={status === BookingStatus.COMPLETED}
          setBookingStatusBody={handleAction}
          title={title}
          pendingAction={action}
          content={content}
          closeModal={onClose}
          open={show}
        />
      </>
    );
  }
  return null;
};

export default BookingDetailsActions;
