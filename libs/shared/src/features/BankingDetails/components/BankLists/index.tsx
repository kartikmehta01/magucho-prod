'use client';

import { BANK_ACTIONS, ButtonTexts } from 'constants/static';
import { BankListingActionManagment, BankListingItem } from '../../types';
import { Button, Modal } from '@/React-Bootstrap';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { useCallback, useEffect, useState } from 'react';
import {
  useDeleteBankAccountMutation,
  useGetBankAccountListMutation,
} from '@/service/payoutApi';

import { BANK_VERIFICATION_MESAGE } from 'constants/message';
import BankDetailsForm from '@/components/Forms/BankDetailsForm';
import { BankDetailsTableHeader } from './Column';
import ConfirmationModal from '@/components/ConfirmationModal';
import LoadingSpinner from '@/components/LoadingSpinner';
import { Table } from '@/components/Table';
import { getAppCookie } from 'lib/helper/session.helper';
import { setPageLoader } from '@/segments/loading.Slice';
import { showToast } from '@/toast';
import useResponse from 'hooks/useResponse';

const BankLists = () => {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [bank, setBank] = useState<BankListingItem | null>();
  const [bankList, setBankList] = useState<BankListingItem[]>([]);
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const compId = getAppCookie('authOptions:companyId');
  const [pendingAction, setPendingAction] =
    useState<BankListingActionManagment>(BankListingActionManagment.NONE);
  const [getBankAccountList, response] = useGetBankAccountListMutation();
  const { pageLoader } = useAppSelector((state) => state.loadingSlice);
  const dispatch = useAppDispatch(); // Using for loader
  const [refetch, setRefetch] = useState(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [deleteBankAccount, responseOfDelete] = useDeleteBankAccountMutation();
  const { isLoading } = useResponse({
    response: responseOfDelete,
    ShowErrorToast: true,
    // ShowSuccessToast: true,
    handleSuccessCallback: () => {
      showToast(BANK_VERIFICATION_MESAGE.delete, 'success', {
        toastId: 'bank_delete',
      });
      setRefetch(true);
      setPendingAction(BankListingActionManagment.NONE);
      setBank(null);
    },
  });
  const { data } = useResponse({
    response,
    ShowErrorToast: true,
    handleSuccessCallback: () => {
      dispatch(setPageLoader(false));
    },
    handleErrorCallback: () => {
      dispatch(setPageLoader(false));
    },
  });

  useEffect(() => {
    if (compId) {
      getBankAccountList({ id: compId as string });
    }
  }, [compId]);

  useEffect(() => {
    if (refetch && compId) {
      getBankAccountList({ id: compId as string });
      setRefetch(false);
    }
  }, [refetch]);

  const handleDetails = useCallback((action: string) => {
    switch (action) {
      case BankListingActionManagment.NONE:
        break;
      case BankListingActionManagment.DELETE:
        setTitle(BANK_ACTIONS.DELETE.title);
        setContent(BANK_ACTIONS.DELETE.content);
        break;
      default:
        break;
    }
  }, []);

  const handleAction = useCallback(
    (action: BankListingActionManagment, bank: BankListingItem): void => {
      setPendingAction(action);
      setBank(bank);
      handleDetails(action);
      if (action === BankListingActionManagment.EDIT) {
        setShowModal(true);
      }
    },
    [],
  );

  const closeModal = useCallback((): void => {
    setBank(null);
    setPendingAction(BankListingActionManagment.NONE);
    setShowModal(false);
  }, []);

  const handlePendingAction = useCallback((): void => {
    switch (pendingAction) {
      case BankListingActionManagment.DELETE:
        if (bank?.isPrimary === true) {
          showToast("Primary Account can't be deleted", 'error');
          closeModal();
          return;
        }
        bank?.id && deleteBankAccount({ id: bank?.id });
        break;
      default:
        break;
    }
  }, [pendingAction, bank]);
  const handleShowModal = useCallback(() => {
    if (bankList.length === 5) {
      showToast('You can only add and use 5 banks at once.', 'error');
      setIsError(true);
    } else {
      setShowModal(true);
    }
  }, [bankList]);
  useEffect(() => {
    if (response.isLoading) {
      dispatch(setPageLoader(true));
    }
  }, [response]);

  useEffect(() => {
    if (data) {
      setBankList(data);
      setIsError(false);
    }
  }, [data]);

  return (
    <div className="position-relative">
      <div className="header-with-btn">
        <Button
          disabled={isError}
          variant="primary"
          type="button"
          className="absolute-btn me-2"
          onClick={() => handleShowModal()}
        >
          Add Bank
        </Button>
      </div>
      {pageLoader ? (
        <LoadingSpinner extraClass="listing-spinner" />
      ) : (
        <Table
          columns={BankDetailsTableHeader}
          rows={bankList}
          onAction={handleAction}
        />
      )}

      <ConfirmationModal
        YesButtonText={isLoading ? ButtonTexts.DELETING : ButtonTexts.DELETE}
        title={title}
        disabled={isLoading}
        content={content}
        open={pendingAction === BankListingActionManagment.DELETE}
        onClose={closeModal}
        onYes={handlePendingAction}
      />

      <Modal show={showModal} className="bank-detail-modal" onHide={closeModal}>
        <Modal.Header closeButton>
          <Modal.Title>
            {bank ? 'Update Bank Details' : 'Add Bank Details'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <BankDetailsForm
            bank={bank}
            setRefetch={setRefetch}
            handleClose={closeModal}
          />
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default BankLists;
