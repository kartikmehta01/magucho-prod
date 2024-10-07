import { AssestTypes } from '@/types';
import { Button, Col, Row } from '@/React-Bootstrap';
import { useCallback, useEffect, useState } from 'react';
import { SlotScheduleResp, SlotScheduleTypePath } from '../../../types';
import { useAddSlotScheduleTypeMutation } from '@/service/assetScheduleApi';

import Input from '@/elements/Input';
import {
  SCHDULE_TYPE,
  AssetScheduleTypeoptions,
  RecuringTypeOptions,
} from '../../../constant';
import Select from '@/elements/Select';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import useResponse from 'hooks/useResponse';

interface ISlotScheduleProp {
  typeOfAsset: AssestTypes;
  id: string;
  refetchData: () => void;
  isDisabled?: boolean;
  slotScheduleData?: SlotScheduleResp;
  disabledAllActions: boolean;
}

export default function ScheduleHeader({
  typeOfAsset,
  id,
  refetchData,
  isDisabled,
  slotScheduleData,
  disabledAllActions,
}: ISlotScheduleProp) {
  const [addSlotScheduleType, response] = useAddSlotScheduleTypeMutation();
  const [isMultidayValue, setIsMultidayValue] = useState<boolean>(
    slotScheduleData?.isMultiday ?? false,
  );
  const [isRecurringValue, setIsRecurringValue] = useState<boolean>(
    slotScheduleData?.isRecurring ?? false,
  );
  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(SCHDULE_TYPE),
    shouldFocusError: true,
  });

  const onSubmitHandler = handleSubmit((bodyData) => {
    try {
      const url = SlotScheduleTypePath[typeOfAsset].replace('{id}', id);
      url &&
        addSlotScheduleType({
          url,
          body: bodyData,
        });
    } catch (error) {
      console.error(error);
    }
  });

  useResponse({
    response: response,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: () => {
      refetchData();
    },
  });

  const handleMultiDayValue = useCallback((val: string) => {
    setValue('isMultiday', val === 'true');
    setIsMultidayValue(val === 'true');
  }, []);

  const handleRecuringValue = useCallback((val: string) => {
    setValue('isRecurring', val === 'true');
    setIsRecurringValue(val === 'true');
  }, []);

  useEffect(() => {
    if (isMultidayValue) {
      setValue('duration', slotScheduleData?.duration ?? 2);
    } else {
      setValue('duration', 1);
    }
  }, [isMultidayValue]);

  useEffect(() => {
    if (slotScheduleData) {
      handleMultiDayValue(String(slotScheduleData?.isMultiday));
      handleRecuringValue(String(slotScheduleData?.isRecurring));
      setValue('duration', slotScheduleData?.duration);
    }
  }, [slotScheduleData]);

  return (
    <div className="header-with-btn mb-3">
      <Row className="w-100">
        <Col>
          <Select
            name="isMultiday"
            onChange={handleMultiDayValue}
            value={String(isMultidayValue)}
            options={AssetScheduleTypeoptions}
            label={'Type of Event'}
            required={false}
            disabled={isDisabled}
          />
        </Col>
        <Col>
          <Select
            name="isRecurring"
            onChange={handleRecuringValue}
            value={String(isRecurringValue)}
            options={RecuringTypeOptions}
            label={'is it a recurring event?'}
            required={false}
            disabled={isDisabled}
          />
        </Col>
        {isMultidayValue && (
          <Col>
            <Input
              name="duration"
              label="No. of Days"
              defaultValue={slotScheduleData ? slotScheduleData?.duration : 0}
              register={register}
              required={false}
              errors={errors}
              type={'number'}
              disabled={isDisabled}
            />
          </Col>
        )}
        {!disabledAllActions && (
          <Col className="schedule-header-save-btn">
            <Button
              variant="primary"
              onClick={onSubmitHandler}
              className="me-0"
              disabled={isDisabled}
            >
              Save
            </Button>
          </Col>
        )}
      </Row>
    </div>
  );
}
