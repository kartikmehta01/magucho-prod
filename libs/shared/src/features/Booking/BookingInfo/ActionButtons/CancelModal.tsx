'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  useCancelBookingUserMutation,
  useGetBookingCancellationQuoteMutation,
} from '@/service/bookingApi';

import { BookingQuoteDetails } from '../../types';
import Button from 'react-bootstrap/Button';
import { ButtonTexts } from 'constants/static';
import { CANCLE_MODAL_CONTENT } from '../../constant/message';
import { Form } from '@/React-Bootstrap';
import Modal from 'react-bootstrap/Modal';
import { TofixedTheNumber } from 'lib/helper/functional';
import useResponse from 'hooks/useResponse';

interface Props {
  readonly title: string;
  readonly content: string;
  onYes?(): void;
  onClose(): void;
  onButtonClick?(): void;
  onClick?(): void;
  bookingId: string;
  open: boolean;
}

const CancelModal: React.FC<Props> = ({
  title,
  content,
  onClose,
  onButtonClick,
  open,
  bookingId,
}: Props) => {
  const [quotes, setQuotes] = useState<BookingQuoteDetails>();
  const [checked, setChecked] = useState<boolean>(false);
  const [getCancellationQuotes, response] =
    useGetBookingCancellationQuoteMutation();
  const [confirmCancellation, responseConfirm] = useCancelBookingUserMutation();
  const getQuoteResponse = useResponse({ response });
  const handleConfirmCallback = useCallback(() => {
    onClose();
  }, [onClose]);
  const { isLoading } = useResponse({
    response: responseConfirm,
    ShowSuccessToast: true,
    ShowErrorToast: true,
    handleSuccessCallback: handleConfirmCallback,
    handleErrorCallback: handleConfirmCallback,
  });
  useEffect(() => {
    if (getQuoteResponse.data) {
      setQuotes(getQuoteResponse.data);
    }
  }, [getQuoteResponse?.data]);

  useEffect(() => {
    if (bookingId && open) {
      getCancellationQuotes({ id: bookingId });
    }
  }, [bookingId, open]);
  const onConfirm = useCallback(() => {
    confirmCancellation({ id: bookingId });
  }, [bookingId]);

  return (
    <>
      <Button variant="danger" onClick={onButtonClick}>
        Cancel Booking
      </Button>
      <Form>
        <Modal
          show={open}
          onHide={() => {
            onClose();
            setChecked(false);
          }}
          centered
        >
          <Modal.Header>
            <Modal.Title className="mb-0">{title}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <p>{content}</p>
            <p className="mb-4">
              {quotes ? (
                <>
                  You will get Rs.{TofixedTheNumber(`${quotes.refundAmount}`)}{' '}
                  that is <strong>{quotes.value}%</strong> of your booking
                  Amount <strong>Rs.{quotes.bookingAmount} </strong> according
                  to Refund Policy
                </>
              ) : (
                CANCLE_MODAL_CONTENT.no_policy_found
              )}
            </p>
            <div className="confirmation-checklist-container">
              <Form.Check
                label={'I agree wih the following conditions'}
                onChange={(e: any) => setChecked(e.target.checked)}
                id={`inline-checkbox`}
                type="checkbox"
              />
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="outline-primary"
              className="modal-btn me-3"
              onClick={() => {
                onClose();
                setChecked(false);
              }}
            >
              No
            </Button>
            <Button
              disabled={isLoading || !checked}
              className="modal-btn"
              onClick={onConfirm}
            >
              {isLoading ? ButtonTexts.UPDATING : ButtonTexts.CONFIRM}
            </Button>
          </Modal.Footer>
        </Modal>
      </Form>
    </>
  );
};

export default CancelModal;
