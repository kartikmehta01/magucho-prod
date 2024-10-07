import { Button, Col, Modal, Row } from '@/React-Bootstrap';
import { ERefundStatusType, IRefundResp } from '../../types';
import { memo, useCallback, useMemo, useState } from 'react';

import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { ROLES } from '@/features/authentication/types';
import { RefundStatusLabels } from './Column';
import { TableStatusText } from '@/components/Table/TableStatusText';
import { VIEW } from '@/assets/images';
import { calculateAmountFromPercentage } from 'lib/helper/functional';
import { generateLabel } from '../../constant/static';
import { useRefundRetryMutation } from '@/service/bookingApi';
import useResponse from 'hooks/useResponse';

type RefundDetailModalProp = {
  refundItem: IRefundResp;
  updateRefetch: (val: boolean) => void;
  role: ROLES;
};

const RefundDetailModal = memo(
  ({ refundItem, updateRefetch }: RefundDetailModalProp) => {
    const [refundRetry, response] = useRefundRetryMutation();
    const [show, setShow] = useState(false);
    useResponse({
      response: response,
      ShowErrorToast: true,
      ShowSuccessToast: true,
      handleSuccessCallback: () => {
        setShow(false);
        updateRefetch(true);
      },
    });

    const statusAction = useMemo(
      () => RefundStatusLabels[refundItem?.status],
      [refundItem?.status],
    );

    const refundTypeActionStatus = useMemo(
      () => RefundStatusLabels[refundItem?.refundType],
      [refundItem?.refundType],
    );

    const handleRetry = useCallback(() => {
      refundRetry({ id: refundItem.id });
    }, [refundItem?.id, refundRetry]);

    return (
      <>
        <ImageWithPlaceholder
          src={VIEW}
          alt="View"
          width={24}
          height={24}
          className="action-btn"
          onClick={() => {
            setShow(true);
          }}
        />
        <Modal
          size="lg"
          className="user-info-modal big-modal"
          show={show}
          onHide={() => {
            setShow(false);
          }}
          centered
        >
          <Modal.Header closeButton>
            <Modal.Title>Refund Details</Modal.Title>
          </Modal.Header>
          <Modal.Body className="refund-modal">
            <Col>
              <Row>
                <Col className="title-details">
                  Refund Request ID :{' '}
                  <span className="value-details">
                    {refundItem?.refundRequestId ?? 'NA'}
                  </span>
                </Col>
                <Col className="title-details">
                  Created On :{' '}
                  <span className="value-details">
                    {' '}
                    {generateLabel(refundItem.createdAt) ?? '-'}
                  </span>
                </Col>
              </Row>
              <Row className="mt-2">
                <Col className="title-details">
                  PG Payment ID :{' '}
                  <span className="value-details">
                    {refundItem.pgPaymentId ?? '-'}
                  </span>
                </Col>
                <Col className="title-details">
                  PG Refund ID :{' '}
                  <span className="value-details">
                    {refundItem.pgRefundId ?? '-'}
                  </span>
                </Col>
              </Row>
              <Row className="mt-2">
                <Col
                  className="title-details d-flex"
                  style={{ display: 'flex' }}
                >
                  <span>Refund Percentage : </span>
                  <span className="value-details">
                    {refundItem?.refundPercentage ?? '-'}
                  </span>
                </Col>
                <Col className="title-details">
                  Refund Amount(INR) :{' '}
                  <span className="value-details">
                    {calculateAmountFromPercentage({
                      percentage: refundItem?.refundPercentage,
                      total: refundItem?.bookingTotal ?? 0,
                    }) ?? '-'}
                  </span>
                </Col>
              </Row>
            </Col>
            <Col>
              <Row>
                <Col className="title-details">
                  Booking Number :{' '}
                  <span className="value-details">
                    {refundItem.bookingNumber ?? '-'}
                  </span>
                </Col>
                <Col className="title-details">
                  Booking Total :{' '}
                  <span className="value-details">
                    {refundItem.bookingTotal ?? '-'}
                  </span>
                </Col>
              </Row>
              <Row className="mt-2">
                <Col className="title-details">
                  Refund Type :{' '}
                  <span className="value-details">
                    {' '}
                    {(
                      <TableStatusText
                        backgroundColor={
                          refundTypeActionStatus?.backgroundColor
                        }
                        color={refundTypeActionStatus?.color}
                        label={refundTypeActionStatus?.label}
                      />
                    ) ?? '-'}
                  </span>
                </Col>
                <Col className="title-details">
                  Refund Status :{' '}
                  <span className="value-details">
                    <TableStatusText
                      backgroundColor={statusAction?.backgroundColor}
                      color={statusAction?.color}
                      label={statusAction?.label?.replace('_', ' ')}
                    />
                  </span>
                </Col>
              </Row>
            </Col>
            {refundItem?.status === ERefundStatusType.FAILED &&
              !refundItem?.pgRefundId && (
                <div className="error-container">
                  <p>
                    {refundItem?.error?.description ?? 'Something Went Wrong'}
                  </p>
                </div>
              )}
          </Modal.Body>
          <Modal.Footer>
            {refundItem?.status === ERefundStatusType.FAILED ? (
              <Button
                onClick={handleRetry}
                type="submit"
                className="modal-btn"
                disabled={response?.isLoading}
              >
                {response?.isLoading ? 're-attempting...' : 'Retry'}
              </Button>
            ) : (
              <Button
                className="modal-btn"
                onClick={() => {
                  setShow(false);
                }}
              >
                Close
              </Button>
            )}
          </Modal.Footer>
        </Modal>
      </>
    );
  },
);

export default RefundDetailModal;
