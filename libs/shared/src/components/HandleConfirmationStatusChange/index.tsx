import { useUpdateAssetStatusMutation } from '@/service/vendorApiServices/assetActionsManagement';
import ConfirmationModal from '../ConfirmationModal';
import { useCallback } from 'react';
import useResponse from 'hooks/useResponse';
import { ButtonTexts } from 'constants/static';

interface HandleConfirmationStatusChangeProps {
  showModal: boolean;
  modalTitle: string;
  modalContent: string;
  onYesClick: () => void;
  onNoClick: () => void;
  closeModal: () => void;
  url: string;
  status: string;
  noteClassName?: string;
  id?: string;
  note?: string;
}

export default function HandleConfirmationStatusChange({
  showModal,
  modalTitle,
  modalContent,
  onYesClick,
  onNoClick,
  closeModal,
  url,
  status,
  noteClassName,
  id,
  note,
}: HandleConfirmationStatusChangeProps) {
  const [updateAssetStatus, responseOfStatus] = useUpdateAssetStatusMutation();

  const handleSuccessCallBack = useCallback(() => {
    onYesClick();
  }, []);
  const { isLoading } = useResponse({
    response: responseOfStatus,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallBack,
  });
  const requestForReview = () => {
    updateAssetStatus({
      url: url,
      ...(id && { id }),
      body: { status },
    });
  };
  return (
    <ConfirmationModal
      noteClassName={noteClassName}
      note={note}
      YesButtonText={isLoading ? ButtonTexts.UPDATING : ButtonTexts.CONFIRM}
      title={modalTitle}
      disabled={isLoading}
      content={modalContent}
      open={showModal}
      onClose={closeModal}
      onNoClick={onNoClick}
      onYes={requestForReview}
    />
  );
}
