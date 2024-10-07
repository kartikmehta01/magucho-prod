import {
  DaySchedulePathUrl,
  DaySlotManagementAction,
  DayStatus,
  SlotDayStatus,
} from '@/features/AssetDetails/types';
import { memo, useCallback, useState } from 'react';
import {
  useDeleteScheduleOfSlotsMutation,
  useEditDaySlotScheduleMutation,
} from '@/service/assetScheduleApi';

import { APPLICATION_ENDPOINTS } from 'constants/endpoints';
import { AssestTypes } from 'types/asset';
import { Button } from 'react-bootstrap';
import ConfirmationModal from '@/components/ConfirmationModal';
import Link from 'next/link';
import { SCHEDULE_CONTENT } from '@/features/priceOptions/constant/message';
import useResponse from 'hooks/useResponse';

interface ISlotWiseActionButtonsProps {
  slotId: string;
  typeOfAsset: AssestTypes;
  hideDelete?: boolean;
  status?: SlotDayStatus;
  deleteScheduleCallBack: () => void;
  isHistoricalSelected: boolean;
  disabledAllActions: boolean;
  selectedDateString: string;
}

const SlotWiseActionButton = ({
  typeOfAsset,
  slotId,
  hideDelete = false,
  status = SlotDayStatus.AVAILABLE,
  isHistoricalSelected,
  disabledAllActions,
  deleteScheduleCallBack,
  selectedDateString,
}: ISlotWiseActionButtonsProps) => {
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [showModal, setShowModal] = useState<boolean>(false);
  const [pendingAction, setPendingAction] = useState<DaySlotManagementAction>(
    DaySlotManagementAction.NONE,
  );

  const [editDaySlotSchedule, responseOfUpdate] =
    useEditDaySlotScheduleMutation();
  const [deleteScheduleOfSlots, deleteRes] = useDeleteScheduleOfSlotsMutation();

  const handleUpadateScussessFail = () => {
    setShowModal(false);
    setContent('');
    setTitle('');
    setPendingAction(DaySlotManagementAction.NONE);
  };

  useResponse({
    response: deleteRes,
    ShowSuccessToast: true,
    ShowErrorToast: true,
    handleSuccessCallback: () => {
      handleUpadateScussessFail();
      deleteScheduleCallBack();
    },
    handleErrorCallback: handleUpadateScussessFail,
  });

  useResponse({
    response: responseOfUpdate,
    ShowSuccessToast: true,
    ShowErrorToast: true,
    handleSuccessCallback: handleUpadateScussessFail,
    handleErrorCallback: handleUpadateScussessFail,
  });

  const handlePendingAction = useCallback((): void => {
    switch (pendingAction) {
      case DaySlotManagementAction.NONE:
        break;
      case DaySlotManagementAction.DISABLE:
        if (slotId) {
          const urlDayTemplate = DaySchedulePathUrl[typeOfAsset];
          const url = urlDayTemplate && urlDayTemplate.replace('{id}', slotId);
          editDaySlotSchedule({
            url,
            body: {
              status: DayStatus.NOT_AVAILABLE,
            },
          });
        }
        break;
      case DaySlotManagementAction.ENABLE:
        if (slotId) {
          const urlDayTemplate = DaySchedulePathUrl[typeOfAsset];
          const url = urlDayTemplate && urlDayTemplate.replace('{id}', slotId);
          editDaySlotSchedule({
            url,
            body: {
              status: DayStatus.AVAILABLE,
            },
          });
        }
        break;
      case DaySlotManagementAction.DELETE:
        if (slotId) {
          const urlDayTemplate = DaySchedulePathUrl[typeOfAsset];
          const url = urlDayTemplate && urlDayTemplate.replace('{id}', slotId);
          deleteScheduleOfSlots({
            url,
          });
        }
        break;
      default:
        break;
    }
  }, [slotId, pendingAction]);

  const handleDetails = (action: string) => {
    switch (action) {
      case DaySlotManagementAction.NONE:
        break;
      case DaySlotManagementAction.DISABLE:
        setTitle(SCHEDULE_CONTENT.DISABLE.title);
        setContent(SCHEDULE_CONTENT.DISABLE.content);
        break;
      case DaySlotManagementAction.ENABLE:
        setTitle(SCHEDULE_CONTENT.ENABLE.title);
        setContent(SCHEDULE_CONTENT.ENABLE.content);
        break;
      case DaySlotManagementAction.DELETE:
        setTitle(SCHEDULE_CONTENT.DELETE.title);
        setContent(SCHEDULE_CONTENT.DELETE.content);
        break;
      default:
        break;
    }
  };

  const handleAction = useCallback((action: DaySlotManagementAction): void => {
    setPendingAction(action);
    handleDetails(action);
    setShowModal(true);
  }, []);

  const closeModal = useCallback((): void => {
    setPendingAction(DaySlotManagementAction.NONE);
    setShowModal(false);
  }, []);

  return (
    <>
      <div className="btn-calender-actions">
        {!isHistoricalSelected && !disabledAllActions && (
          <>
            <Button
              type="button"
              variant="primary"
              onClick={() =>
                handleAction(
                  status === SlotDayStatus.AVAILABLE
                    ? DaySlotManagementAction.DISABLE
                    : DaySlotManagementAction.ENABLE,
                )
              }
              title={
                status === SlotDayStatus.AVAILABLE
                  ? 'Disable this Date'
                  : 'Enable this Date'
              }
            >
              {status === SlotDayStatus.AVAILABLE ? (
                <span>Disable</span>
              ) : (
                <span>Enable</span>
              )}
            </Button>
            {!hideDelete && (
              <Button
                type="button"
                variant="primary"
                onClick={() => handleAction(DaySlotManagementAction.DELETE)}
                title="Delete this Date"
              >
                Delete
              </Button>
            )}
          </>
        )}
        <Link
          className="btn btn-primary"
          href={`${APPLICATION_ENDPOINTS.BOOKINGS}?scheduleId=${slotId}&starteDate=${selectedDateString}`}
        >
          View Bookings
        </Link>
        <ConfirmationModal
          title={title}
          content={content}
          open={showModal}
          onClose={closeModal}
          onYes={handlePendingAction}
        />
      </div>
    </>
  );
};

export default memo(SlotWiseActionButton);
