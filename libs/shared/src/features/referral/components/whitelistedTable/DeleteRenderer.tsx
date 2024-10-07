import { Dispatch, SetStateAction, useEffect } from 'react';

import ConfirmationModal from '@/components/ConfirmationModal';
import { REFERRAL_ACTION_CONTENT } from '../../constants';
import { ReferralResp } from '@/types';
import { showToast } from '@/toast';
import { useDeleteReferralMutation } from '@/service/referralApi';
import { ButtonTexts } from 'constants/static';

interface DeleteRendererProps {
  item: ReferralResp;
  setTableRefetch: Dispatch<SetStateAction<boolean>>;
  show: boolean;
  setShow: () => void;
}
export const DeleteRenderer: React.FC<DeleteRendererProps> = ({
  item,
  setTableRefetch,
  show,
  setShow,
}) => {
  const [deleteReferral, response] = useDeleteReferralMutation();

  const deleteMe = () => {
    deleteReferral({ id: item.id, assetType: item.assetType });
  };
  const closeModal = () => {
    setShow();
  };
  useEffect(() => {
    if (response.isError) {
      if ('data' in response.error) {
        showToast(response.error.data.message, 'error');
        closeModal();
        return;
      }
    }
    if (response.isSuccess) {
      showToast(response.data.message, 'success');
      setTableRefetch(true);
      closeModal();
    }
  }, [response]);

  return (
    <>
      <ConfirmationModal
        YesButtonText={
          response.isLoading ? ButtonTexts.DELETING : ButtonTexts.DELETE
        }
        disabled={response?.isLoading}
        title={REFERRAL_ACTION_CONTENT.REMOVE.title}
        content={REFERRAL_ACTION_CONTENT.REMOVE.content}
        open={show}
        onClose={closeModal}
        onYes={deleteMe}
      />
    </>
  );
};
