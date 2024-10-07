'use client';

import { memo, useCallback, useState } from 'react';

import { AssestTypes } from 'types/asset';
import { Button } from '@/React-Bootstrap';
import ConfirmationModal from '@/components/ConfirmationModal';
import { SCHEDULE_CONTENT } from '@/features/priceOptions/constant/message';
import { ScheduleDeletePathUrl } from '@/features/AssetDetails/types';
import { useDeleteAssetFutureScheduleMutation } from '@/service/assetScheduleApi';
import useResponse from 'hooks/useResponse';

interface IDeleteAllScheduleButtonProps {
  assetId: string;
  typeOfAsset: AssestTypes;
  onCancle(val?: boolean): void;
  onResetCallBack(val: string, resetForce?: boolean): void;
  refetchAsset?: () => void;
}

const DeleteAllScheduleButton = ({
  assetId,
  typeOfAsset,
  onCancle,
  onResetCallBack,
  refetchAsset,
}: IDeleteAllScheduleButtonProps) => {
  const [showModal, setShowModal] = useState(false);
  const closeModal = () => setShowModal(false);

  const [deleteAssetFutureSchedule, deleteRes] =
    useDeleteAssetFutureScheduleMutation();

  const callback = useCallback(() => {
    onCancle(true);
    setShowModal(false);
    onResetCallBack('', true);
  }, [onCancle, onResetCallBack]);

  const SuccessCallback = useCallback(() => {
    onCancle(true);
    setShowModal(false);
    onResetCallBack('', true);
    if (refetchAsset) {
      refetchAsset();
    }
  }, [onCancle, onResetCallBack, refetchAsset]);

  useResponse({
    response: deleteRes,
    ShowSuccessToast: true,
    ShowErrorToast: true,
    handleSuccessCallback: SuccessCallback,
    handleErrorCallback: callback,
  });

  const onYes = () => {
    const deletePathUrl = ScheduleDeletePathUrl[typeOfAsset];
    deleteAssetFutureSchedule({
      url: deletePathUrl.replace('{id}', assetId),
    });
  };

  return (
    <>
      <Button
        type="button"
        onClick={() => setShowModal(true)}
        variant="danger"
        className="modal-btn"
      >
        Reset Future Schedules
      </Button>
      <ConfirmationModal
        title={SCHEDULE_CONTENT.CLEARALL.title}
        content={SCHEDULE_CONTENT.CLEARALL.content}
        open={showModal}
        onClose={closeModal}
        onYes={onYes}
      />
    </>
  );
};

export default memo(DeleteAllScheduleButton);
