import { Button, Modal } from '@/React-Bootstrap';
import { ITransactionDue, TransactionsType } from '../../types';
import { memo, useState } from 'react';

import DueTable from './DueTable';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { VIEW } from '@/assets/images';

type TransactionDueModalProps = {
  platformDue: ITransactionDue[];
  vendorDue: ITransactionDue[];
  transactionType: TransactionsType | string;
  total?: number;
};

const TransactionDueModal = memo(
  ({
    platformDue,
    vendorDue,
    transactionType,
    total,
  }: TransactionDueModalProps) => {
    const [show, setShow] = useState(false);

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
            <Modal.Title>Transaction Details</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <DueTable label={'Vendor Due'} rows={vendorDue ?? []} />

            <DueTable label={'Platform Due'} rows={platformDue ?? []} />
          </Modal.Body>
          <Modal.Footer>
            <Button
              className="modal-btn"
              onClick={() => {
                setShow(false);
              }}
            >
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </>
    );
  },
);

export default TransactionDueModal;
