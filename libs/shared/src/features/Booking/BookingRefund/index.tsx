import {
  BookedAssetResp,
  BookingRefundActions,
  BookingRefundBody,
  RefundRequest,
  RefundRequestHistory,
  RefundRequestStatus,
} from '../types';
import { memo, useCallback, useState } from 'react';
import {
  useGetrefundRequestsByIdQuery,
  useRefundRequestDetailsQuery,
  useRefundRequestsActionMutation,
} from '@/service/bookingApi';

import { BOOKING_REFUND_ACTIONS_MODAL_CONTENT } from '../constant/message';
import { Button } from 'react-bootstrap';
import { ROLES } from '@/features/authentication/types';
import RefundActionModal from './RefundActionModal';
import RefundHistoryTable from './RefundDetailsTable';
import RefundInfo from './RefundInfo';
import useResponse from 'hooks/useResponse';

const BookingRefunds = ({
  bookingItem,
  role,
  bookingDetailsId,
}: {
  bookingItem: BookedAssetResp;
  role: ROLES;
  bookingDetailsId?: string;
}) => {
  const { data: bookingRefundItem } = useGetrefundRequestsByIdQuery(
    { id: bookingDetailsId ?? '' },
    {
      skip: !bookingDetailsId,
      refetchOnMountOrArgChange: true,
    },
  );

  const { data: refundItemDetails, refetch } = useRefundRequestDetailsQuery(
    {
      id: bookingRefundItem?.id as string,
      bookingId: bookingItem?.id as string,
    },
    {
      skip: !bookingItem?.id || !bookingRefundItem?.id,
      refetchOnMountOrArgChange: true,
    },
  );

  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const handleSuccessCallBack = useCallback(() => {
    setPendingAction(BookingRefundActions.NONE);
    refetch();
  }, []);
  const [refundAction, responseAction] = useRefundRequestsActionMutation();

  const { isLoading } = useResponse({
    response: responseAction,
    ShowSuccessToast: true,
    ShowErrorToast: true,
    handleSuccessCallback: handleSuccessCallBack,
  });
  const [pendingAction, setPendingAction] = useState<BookingRefundActions>(
    BookingRefundActions.NONE,
  );
  const handlePendingAction = useCallback(
    (refund: BookingRefundBody): void => {
      switch (pendingAction) {
        case BookingRefundActions.ISSUE_CLOSED_WITH_REFUND:
          if (refund)
            refundAction({
              id: bookingRefundItem?.id,
              percentageApproved: refund.percentageApproved,
              status: pendingAction,
              message: refund.message,
            });
          break;
        case BookingRefundActions.ISSUE_CLOSED:
          if (refund)
            refundAction({
              id: bookingRefundItem?.id,
              status: pendingAction,
              message: refund?.message,
            });
          break;
        case BookingRefundActions.DISPUTE_CLOSED:
          if (refund)
            refundAction({
              id: bookingRefundItem?.id,
              status: pendingAction,
              message: refund?.message,
            });

          break;
        case BookingRefundActions.DISPUTE_CLOSED_WITH_REFUND:
          if (refund)
            refundAction({
              id: bookingRefundItem?.id,
              percentageApproved: refund?.percentageApproved,
              status: pendingAction,
              message: refund?.message,
            });
          break;
        default:
          break;
      }
    },
    [pendingAction, bookingRefundItem],
  );

  const handleDetails = (action: string) => {
    switch (action) {
      case BookingRefundActions.NONE:
        break;
      case BookingRefundActions.ISSUE_CLOSED_WITH_REFUND:
        setTitle(BOOKING_REFUND_ACTIONS_MODAL_CONTENT.APPROVED.title);
        setContent(BOOKING_REFUND_ACTIONS_MODAL_CONTENT.APPROVED.content);
        setPendingAction(BookingRefundActions.ISSUE_CLOSED_WITH_REFUND);
        break;
      case BookingRefundActions.ISSUE_CLOSED:
        setTitle(BOOKING_REFUND_ACTIONS_MODAL_CONTENT.REJECTED.title);
        setContent(BOOKING_REFUND_ACTIONS_MODAL_CONTENT.REJECTED.content);
        setPendingAction(BookingRefundActions.ISSUE_CLOSED);
        break;
      case BookingRefundActions.DISPUTE_CLOSED:
        setTitle(BOOKING_REFUND_ACTIONS_MODAL_CONTENT.CLOSED.title);
        setContent(BOOKING_REFUND_ACTIONS_MODAL_CONTENT.CLOSED.content);
        setPendingAction(BookingRefundActions.DISPUTE_CLOSED);
        break;
      case BookingRefundActions.DISPUTE_CLOSED_WITH_REFUND:
        setTitle(BOOKING_REFUND_ACTIONS_MODAL_CONTENT.CLOSED_WITH_REFUND.title);
        setContent(
          BOOKING_REFUND_ACTIONS_MODAL_CONTENT.CLOSED_WITH_REFUND.content,
        );
        setPendingAction(BookingRefundActions.DISPUTE_CLOSED_WITH_REFUND);
        break;
      default:
        break;
    }
  };

  const closeModal = useCallback(
    (): void => setPendingAction(BookingRefundActions.NONE),
    [],
  );
  return (
    <div className="tab-content">
      <div className="booking-detail-container">
        <div className="booking-summery-container">
          <div className="invoice-section">
            {refundItemDetails?.data && (
              <RefundInfo
                paymentStatus={bookingItem?.paymentStatus}
                bookingRefundItem={refundItemDetails?.data}
              />
            )}
            {!refundItemDetails?.data && <>No Refund Request Found</>}
            {(role === ROLES.vendor &&
              refundItemDetails?.data?.status ===
                RefundRequestStatus.ISSUE_RAISED) ||
            (role === ROLES.admin &&
              refundItemDetails?.data?.status ===
                RefundRequestStatus.DISPUTE_RAISED) ? (
              <>
                <div
                  className="btn-container custom-with-container"
                  style={{
                    float: 'right',
                    display: 'flex',
                  }}
                >
                  <Button
                    variant="outline-primary m-1"
                    onClick={() =>
                      handleDetails(
                        role === ROLES.vendor
                          ? BookingRefundActions.ISSUE_CLOSED_WITH_REFUND
                          : BookingRefundActions.DISPUTE_CLOSED_WITH_REFUND,
                      )
                    }
                  >
                    Close With Refund
                  </Button>
                  <Button
                    variant="outline-primary m-1"
                    onClick={() =>
                      role === ROLES.vendor
                        ? handleDetails(BookingRefundActions.ISSUE_CLOSED)
                        : handleDetails(BookingRefundActions.DISPUTE_CLOSED)
                    }
                  >
                    Close
                  </Button>
                  <RefundActionModal
                    isLoading={isLoading}
                    bookingId={refundItemDetails?.data?.bookingId}
                    role={role}
                    bookingAmount={Number(
                      refundItemDetails?.data?.bookingAmount,
                    )}
                    isApprovedModal={
                      pendingAction ===
                        BookingRefundActions.ISSUE_CLOSED_WITH_REFUND ||
                      pendingAction ===
                        BookingRefundActions.DISPUTE_CLOSED_WITH_REFUND
                        ? true
                        : false
                    }
                    action={pendingAction}
                    setBookingRefundBody={handlePendingAction}
                    title={title}
                    content={content}
                    closeModal={closeModal}
                    open={
                      pendingAction ===
                        BookingRefundActions.ISSUE_CLOSED_WITH_REFUND ||
                      pendingAction === BookingRefundActions.ISSUE_CLOSED ||
                      pendingAction === BookingRefundActions.DISPUTE_CLOSED ||
                      pendingAction ===
                        BookingRefundActions.DISPUTE_CLOSED_WITH_REFUND
                    }
                  />
                </div>
              </>
            ) : null}
          </div>
        </div>
        {bookingItem && refundItemDetails?.data ? (
          <div className="invoice-section">
            <RefundHistoryTable
              history={
                refundItemDetails?.data?.history as RefundRequestHistory[]
              }
            />
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default memo(BookingRefunds);
