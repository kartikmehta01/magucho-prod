import { AssestTypes, AssetTabsType } from '@/types';
import {
  DateInputTypeEnum,
  isBodySameAsPrev,
  isEndDateBeforeStartDate,
  setEndDateAccordingly,
  validateFormData,
} from '@/features/AssetDetails/constant/static';
import {
  DaySchedulePathUrl,
  DayStatus,
  SchedulePathUrl,
  SlotScheduleDays,
} from '@/features/AssetDetails/types';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import {
  useAddSlotScheduleMutation,
  useDeleteScheduleOfSlotsMutation,
  useEditDaySlotScheduleMutation,
} from '@/service/assetScheduleApi';

import ConfirmationModal from '@/components/ConfirmationModal';
import Icon from '@/components/Icon';
import Input from '@/elements/Input';
import { PRICE_OPTION_CONTENT } from '@/features/AssetDetails/constant/message';
import { ROLES } from '@/features/authentication/types';
import { SLOT_SCHEDULE } from '@/features/AssetDetails/constant/option.validation';
import { hasValidationRules } from 'lib/helper/functional';
import moment from 'moment';
import { showToast } from '@/toast';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

export default function DateInputElement({
  scheduleData,
  inputType,
  role,
  typeOfAsset,
  assetId,
  setRefetch,
  duration,
  withSelection,
  handleDecButtonClick,
}: {
  scheduleData?: SlotScheduleDays;
  inputType: DateInputTypeEnum;
  role: ROLES;
  typeOfAsset: AssestTypes;
  assetId: string;
  setRefetch: Dispatch<SetStateAction<boolean>>;
  duration: number;
  withSelection: boolean;
  handleDecButtonClick: () => void;
}) {
  const [defaultDate, setDefaultDate] = useState<Date | string | undefined>();
  const [startDate, setStartDate] = useState<Date | string>();
  const [addSlotSchedule, response] = useAddSlotScheduleMutation();
  const [editDaySlotSchedule, responseOfEdit] =
    useEditDaySlotScheduleMutation();
  const [deleteScheduleOfSlots, responseOfDelete] =
    useDeleteScheduleOfSlotsMutation();
  const [slotUrl, setSlotUrl] = useState<string>('');
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [isDisable, setIsDisable] = useState<boolean>(false);
  const [isEdDisable, setIsEdDisable] = useState<boolean>(false);
  const [inputErrors, setInputErrors] = useState<string>('');
  const [isEditBtn, setIsEditBtn] = useState<boolean>(!withSelection);

  const {
    register,
    setValue,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(SLOT_SCHEDULE),
    shouldFocusError: true,
  });

  useEffect(() => {
    if (!scheduleData && inputType === DateInputTypeEnum.MULTIPLE_RANGE_INPUT) {
      setIsEdDisable(true);
    }
    if (scheduleData && scheduleData.startDate) {
      if (
        isEndDateBeforeStartDate(new Date(), scheduleData.startDate) &&
        scheduleData.id
      ) {
        setIsDisable(true);
      }
      if (
        scheduleData.endDate &&
        (isEndDateBeforeStartDate(new Date(), scheduleData.endDate) ||
          inputType === DateInputTypeEnum.MULTIPLE_RANGE_INPUT) &&
        scheduleData.id
      ) {
        setIsEdDisable(true);
      }
      setValue(
        'startDate',
        moment(scheduleData.startDate).format('YYYY-MM-DD'),
      );
      setStartDate(moment(scheduleData.startDate).format('YYYY-MM-DD'));
      inputType !== DateInputTypeEnum.ONE_INPUT &&
        setValue('endDate', moment(scheduleData.endDate).format('YYYY-MM-DD'));
    }
  }, [scheduleData, inputType]);

  useEffect(() => {
    if (
      typeOfAsset &&
      typeOfAsset !== AssestTypes.PRODUCT &&
      (role === ROLES.vendor || role === ROLES.admin)
    ) {
      if (scheduleData && scheduleData.id) {
        let url = DaySchedulePathUrl[typeOfAsset];
        url = url.replace('{id}', scheduleData.id);
        setSlotUrl(url);
      } else {
        let url = SchedulePathUrl[typeOfAsset];
        url = url.replace('{id}', assetId);
        setSlotUrl(url);
      }
    }
  }, [typeOfAsset, assetId, scheduleData, assetId]);

  const onSubmitHandler = handleSubmit((bodyData) => {
    let newBodyData = bodyData;
    if (inputType === DateInputTypeEnum.ONE_INPUT) {
      newBodyData = { startDate: bodyData.startDate, status: bodyData.status };
    }
    const diff = isBodySameAsPrev(bodyData, scheduleData);
    if (scheduleData?.id && JSON.stringify(diff) === '{}') {
      setIsEditBtn(true);
      setInputErrors('');
      return;
    }
    const validationError = validateFormData(
      diff,
      inputType,
      duration,
      scheduleData?.id,
    );

    if (validationError) {
      setInputErrors(validationError);
      return;
    }
    if (scheduleData && scheduleData.id) {
      editDaySlotSchedule({
        url: slotUrl,
        body: diff,
      });
    } else {
      addSlotSchedule({
        url: slotUrl,
        body: newBodyData,
      });
    }
    setInputErrors('');
  });

  const deleteSchedule = () => {
    if (scheduleData && scheduleData.id) {
      deleteScheduleOfSlots({ url: slotUrl });
    }
    setShowDeleteModal(false);
  };

  useEffect(() => {
    setValue('status', DayStatus.AVAILABLE);
  }, [setValue]);

  useEffect(() => {
    if (response.isError) {
      if ('data' in response.error) {
        showToast(response.error.data.message, 'error');
        return;
      }
    }
    if (response.isSuccess) {
      if (response.data.message) {
        // dispatch(setPageLoader(false));
        setInputErrors('');
        showToast(response.data.message, 'success');
        setIsEditBtn(true);
        setRefetch && setRefetch(true);
      }
    }
  }, [response]);

  useEffect(() => {
    if (responseOfEdit.isError) {
      if ('data' in responseOfEdit.error) {
        showToast(responseOfEdit.error.data.message, 'error');
        return;
      }
    }
    if (responseOfEdit.isSuccess) {
      if (responseOfEdit.data.message) {
        // dispatch(setPageLoader(false));
        setInputErrors('');
        showToast(responseOfEdit.data.message, 'success');
        setIsEditBtn(true);
        setRefetch && setRefetch(true);
      }
    }
  }, [responseOfEdit]);

  useEffect(() => {
    if (responseOfDelete.isError) {
      if ('data' in responseOfDelete.error) {
        showToast(responseOfDelete.error.data.message, 'error');
        return;
      }
    }
    if (responseOfDelete.isSuccess) {
      if (responseOfDelete.data.message) {
        // dispatch(setPageLoader(false));
        setInputErrors('');
        showToast(responseOfDelete.data.message, 'success');
        setShowDeleteModal(false);
        setRefetch && setRefetch(true);
      }
    }
  }, [responseOfDelete]);

  const onStartChange = (date: Date) => {
    setDefaultDate(date);
    setStartDate(moment(date).format('YYYY-MM-DD'));
    setEndDateAccordingly(date, duration, inputType, setValue);
  };

  const onEditBtnClick = () => {
    if (isEditBtn) {
      setIsEditBtn(false);
      return;
    }
    onSubmitHandler();
  };

  const onDeleteBtnClick = () => {
    if (!scheduleData?.id) {
      reset();
      handleDecButtonClick();
      return;
    }
    setShowDeleteModal(true);
  };

  return (
    <>
      <div className="multi-range-input-container">
        <div className="multi-range-input-item">
          <Input
            name="startDate"
            errors={errors}
            placeholder="Select a Start Date"
            type="Date"
            register={register}
            disabled={role === ROLES.admin || isDisable || isEditBtn}
            value={startDate as string}
            onChange={onStartChange}
            minDate={moment(new Date())}
            required={hasValidationRules('startDate', SLOT_SCHEDULE)}
          />
        </div>
        {inputType !== DateInputTypeEnum.ONE_INPUT && (
          <div className="multi-range-input-item">
            <Input
              name="endDate"
              errors={errors}
              placeholder="Select a End Date"
              type="Date"
              register={register}
              disabled={role === ROLES.admin || isEdDisable || isEditBtn}
              defaultValue={
                defaultDate ? moment(defaultDate).format('YYYY-MM-DD') : ''
              }
              onChange={(date: Date) => {
                setDefaultDate(date);
              }}
              minDate={moment(new Date())}
              required={hasValidationRules('endDate', SLOT_SCHEDULE)}
            />
          </div>
        )}
        {role !== ROLES.admin && (!isDisable || !isEdDisable) && (
          <div
            className="multi-range-input-action-item"
            onClick={onEditBtnClick}
          >
            <span className="material-symbols-outlined">
              <Icon name={isEditBtn ? 'EDIT' : 'done'} height={18} width={18} />
            </span>
          </div>
        )}
        {role !== ROLES.admin && (
          <div
            className="multi-range-input-action-item"
            onClick={onDeleteBtnClick}
          >
            <span className="material-symbols-outlined">
              <Icon name="delete" height={18} width={18} />
            </span>
          </div>
        )}
      </div>
      {inputErrors && <p className="text-danger mt-2">{inputErrors}</p>}

      <ConfirmationModal
        title={PRICE_OPTION_CONTENT.DELETE.title}
        content={PRICE_OPTION_CONTENT.DELETE.content}
        open={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
        }}
        onYes={deleteSchedule}
      />
    </>
  );
}
