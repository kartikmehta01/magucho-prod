'use client';

import { Button, Form } from '@/React-Bootstrap';
import {
  DaySchedulePathUrl,
  DayStatus,
  SchedulePathUrl,
  ScheduleType,
} from '@/features/AssetDetails/types';
import { GetApiFormatedDate, GetUiFormatedDate } from 'lib/helper/functional';
import { ICustomDates, IDateRangeProps } from './types';
import {
  useAddSlotScheduleMutation,
  useEditDaySlotScheduleMutation,
} from '@/service/assetScheduleApi';

import { ASSET_SCHDULE } from '@/features/AssetDetails/constant';
import { AssestTypes } from 'types/asset';
import DeleteAllScheduleButton from './DeleteAllScheduleButton';
/* eslint-disable @nx/enforce-module-boundaries */
import InputWithActionable from '@/elements/InputWithActionable';
import { showToast } from '@/toast';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import useResponse from 'hooks/useResponse';
import { yupResolver } from '@hookform/resolvers/yup';

interface IScheduleCalendarInput {
  dateRange?: IDateRangeProps;
  existingDateRange?: IDateRangeProps;
  signleDayRecSlotStartDay?: ICustomDates;
  isButtonActive?: boolean;
  isSave: boolean;
  onStartDateEditStart: () => void;
  onEndDateEditStart: () => void;
  onCancel: (val?: boolean) => void;
  onResetCallBack: (val: string, reset?: boolean) => void;
  typeOfAsset: AssestTypes;
  id: string;
  isFuruteData: boolean;
  showInputActions: boolean;
  startDateEdit: boolean;
  endDateEdit: boolean;
  updateScheduleId?: string;
  hideDeleteButton: boolean;
  children: React.ReactNode;
  singleDayRecurring: boolean;
  refetchAsset?: () => void;
}

const ScheduleCalendarInput = ({
  dateRange,
  isButtonActive = false,
  isSave,
  onStartDateEditStart,
  onEndDateEditStart,
  onCancel,
  onResetCallBack,
  typeOfAsset,
  id,
  showInputActions,
  startDateEdit,
  endDateEdit,
  updateScheduleId,
  existingDateRange,
  children,
  isFuruteData,
  hideDeleteButton,
  singleDayRecurring,
  signleDayRecSlotStartDay,
  refetchAsset,
}: IScheduleCalendarInput) => {
  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(ASSET_SCHDULE),
    shouldFocusError: true,
  });

  useEffect(() => {
    if (dateRange || existingDateRange) {
      setValue(
        'startDate',
        GetUiFormatedDate(dateRange?.startDate ?? existingDateRange?.startDate),
      );
      setValue(
        'endDate',
        GetUiFormatedDate(dateRange?.endDate ?? existingDateRange?.endDate),
      );
    }
  }, [dateRange, existingDateRange]);

  const [addSlotSchedule, responseOfAdd] = useAddSlotScheduleMutation();
  const [editDaySlotSchedule, responseOfUpdate] =
    useEditDaySlotScheduleMutation();

  useResponse({
    response: responseOfAdd,
    ShowSuccessToast: true,
    ShowErrorToast: true,
    handleSuccessCallback: () => {
      onCancel();
    },
  });
  useResponse({
    response: responseOfUpdate,
    ShowSuccessToast: true,
    ShowErrorToast: true,
    handleSuccessCallback: () => {
      onCancel();
    },
  });

  const onSubmitHandler = handleSubmit((bodyData: ScheduleType) => {
    bodyData = {
      startDate: GetApiFormatedDate(bodyData.startDate),
      endDate: GetApiFormatedDate(bodyData.endDate),
    };
    if (singleDayRecurring && bodyData.startDate === bodyData.endDate) {
      showToast('Start and end date cannot be same', 'error');
      return;
    }
    if (singleDayRecurring && signleDayRecSlotStartDay && bodyData.startDate) {
      delete bodyData.startDate;
    }
    if (isSave) {
      const scheduleUrl = SchedulePathUrl[typeOfAsset].replace('{id}', id);
      addSlotSchedule({
        url: scheduleUrl,
        body: {
          ...bodyData,
          status: DayStatus.AVAILABLE,
        },
      });
    } else if (updateScheduleId) {
      const daySchedule = DaySchedulePathUrl[typeOfAsset].replace(
        '{id}',
        updateScheduleId,
      );
      editDaySlotSchedule({
        url: daySchedule,
        body: {
          ...bodyData,
          status: DayStatus.AVAILABLE,
        },
      });
    }
  });

  return (
    <Form onSubmit={onSubmitHandler} className="editable-detail">
      <div className="editable-detail-top-section">
        <p className="text">Editable From:</p>
        <InputWithActionable
          name="startDate"
          type="string"
          required={false}
          isEdit={startDateEdit}
          errors={errors}
          setValue={(value: any) => setValue('startDate', value)}
          register={register}
          prevValue={GetUiFormatedDate(
            dateRange?.startDate ?? existingDateRange?.startDate,
          )}
          value={GetUiFormatedDate(
            dateRange?.startDate ?? existingDateRange?.startDate,
          )}
          onEditClick={onStartDateEditStart}
          label="Start Date"
          placeholder="Start Date"
          disabled
          showActions={showInputActions}
          showSaveDelete={false}
        />
        <InputWithActionable
          name="endDate"
          type="string"
          required={false}
          isEdit={endDateEdit}
          setValue={(value: any) => setValue('endDate', value)}
          errors={errors}
          onEditClick={onEndDateEditStart}
          prevValue={GetUiFormatedDate(
            dateRange?.endDate ?? existingDateRange?.endDate,
          )}
          value={GetUiFormatedDate(
            dateRange?.endDate ?? existingDateRange?.endDate,
          )}
          label="End Date"
          placeholder="End Date"
          disabled
          showActions={showInputActions}
          showSaveDelete={false}
        />
      </div>
      <div className="sc-calender-container-outer">
        {children && children}
        <div className="clender-button-group">
          {(!isSave || updateScheduleId) &&
            isFuruteData &&
            !hideDeleteButton && (
              <DeleteAllScheduleButton
                refetchAsset={refetchAsset}
                typeOfAsset={typeOfAsset}
                onResetCallBack={onResetCallBack}
                assetId={id}
                onCancle={onCancel}
              />
            )}

          {(startDateEdit || endDateEdit) && (
            <Button
              type="button"
              variant="danger"
              onClick={() => onCancel(true)}
              className="modal-btn"
            >
              Cancel
            </Button>
          )}
          {isButtonActive && (
            <Button type="submit" variant="primary" className="modal-btn">
              {isSave ? 'Save' : 'Update'}
            </Button>
          )}
        </div>
      </div>
    </Form>
  );
};
export default ScheduleCalendarInput;
