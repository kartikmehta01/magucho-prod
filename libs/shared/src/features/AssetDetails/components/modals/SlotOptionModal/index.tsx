import { Dispatch, SetStateAction, useCallback } from 'react';
import {
  MinuteOptions,
  updateTime,
} from '@/features/AssetDetails/constant/static';
import {
  SlotOptionDto,
  SlotOptionPathEditAndDelete,
  SlotOptionPathGetAndPost,
} from '../../../types';
import TimeSelector, { TimeSlectorType } from '@/components/TimeSelector';
import { convertTime24ToISO, hasValidationRules } from 'lib/helper/functional';
import {
  useCreateSlotOptionsMutation,
  useEditSlotOptionsMutation,
} from '@/service/slotsApi';

import Button from 'react-bootstrap/Button';
import { CREATE_SLOT_OPTION } from '@/features/AssetDetails/constant/option.validation';
import Checkbox from '@/elements/CheckBox';
import { Form } from '@/React-Bootstrap';
import Input from '@/elements/Input';
import Modal from 'react-bootstrap/Modal';
import { ROLES } from '@/features/authentication/types';
import { SlotOptionResp } from '@/features/AssetDetails/types';
import { areJsonObjectsEqual } from '@/features/admin/constant/helper';
import { findChangedProperties } from '@/features/vendor/constants';
import moment from 'moment';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import useResponse from 'hooks/useResponse';
import { useState } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';

type SlotOptionModalProps = {
  clickedId?: string;
  optionItem?: SlotOptionResp;
  show: boolean;
  role: ROLES;
  setShow: React.Dispatch<React.SetStateAction<boolean>>;
  setSaveClicked: Dispatch<SetStateAction<boolean>>;
  onClose(): void;
  typeOfAsset: string;
};

function SlotOptionModal({
  optionItem,
  show,
  setShow,
  setSaveClicked,
  typeOfAsset,
  clickedId,
  role,
  onClose,
}: SlotOptionModalProps) {
  const [editSlotOptions, response] = useEditSlotOptionsMutation();
  const [createSlotOptions, responseOfCreate] = useCreateSlotOptionsMutation();
  const [slotUrl, setSlotUrl] = useState('');
  const {
    register,
    setValue,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(CREATE_SLOT_OPTION),
    shouldFocusError: true,
  });

  const handleClose = () => {
    reset({
      name: '',
      startTime: undefined,
      endTime: undefined,
      quantity: 0,
      isDefault: false,
      updateExistingSchedule: false,
    });
    onClose();
  };

  const setFormattedTime = (time: keyof SlotOptionResp) => {
    if (time && optionItem && optionItem[time]) {
      setValue(time, optionItem[time]);
    }
  };

  const getFormattedTime = (
    time: keyof SlotOptionResp,
  ): TimeSlectorType | undefined => {
    if (time && optionItem && optionItem[time]) {
      const momentTime = moment(optionItem[time] as string, 'hh:mm A');
      return {
        hour: momentTime.format('h'),
        min: momentTime.format('mm'),
        amPm: momentTime.format('A'),
      };
    }
  };

  const onSubmitHandler = handleSubmit((bodyData) => {
    let { id, ...rest } = bodyData;
    if (optionItem?.id) {
      rest = findChangedProperties(optionItem, bodyData) as SlotOptionDto;
    }
    if (rest.startTime) {
      rest.startTime = convertTime24ToISO(rest.startTime);
    }
    if (rest.endTime) {
      rest.endTime = convertTime24ToISO(rest.endTime);
    }
    const changing: any = {
      id: optionItem?.id,
      name: optionItem?.name,
      startTime: optionItem?.startTime,
      quantity: parseInt(optionItem?.quantity + ''),
      isDefault: optionItem?.isDefault,
    };

    if (optionItem?.endTime) {
      changing.endTime = optionItem.endTime;
    }

    if (
      optionItem?.id &&
      !areJsonObjectsEqual({ ...changing }, { ...bodyData })
    ) {
      const { updateExistingSchedule, ...newBoyData } = rest;
      editSlotOptions({ url: slotUrl, body: newBoyData as SlotOptionDto });
    } else if (!optionItem) {
      createSlotOptions({ url: slotUrl, body: rest as SlotOptionDto });
    } else {
      handleClose();
    }
  });

  useEffect(() => {
    const idToUpdate = optionItem?.id || clickedId || '';
    let urlTemplate;
    if (optionItem?.id) {
      urlTemplate = SlotOptionPathEditAndDelete[typeOfAsset];
    } else {
      urlTemplate = SlotOptionPathGetAndPost[typeOfAsset];
    }

    if (urlTemplate) {
      const url = urlTemplate.replace(
        `${optionItem && optionItem.id ? '{slotId}' : '{assetId}'}`,
        idToUpdate,
      );
      setSlotUrl(url);
    }
  }, [typeOfAsset, optionItem, clickedId]);

  useEffect(() => {
    if (optionItem?.name) {
      setValue('name', optionItem?.name);
      setFormattedTime('startTime');
      setFormattedTime('endTime');
      setValue('quantity', optionItem.quantity);
      setValue('id', optionItem.id);
      setValue('isDefault', optionItem?.isDefault);
      setValue('isAllDay', optionItem?.isAllDay);
    }
  }, [optionItem]);
  const handleSuccessCallback = useCallback(() => {
    setSaveClicked(true);
    handleClose();
  }, []);
  const { isLoading: updateLoading } = useResponse({
    response,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallback,
  });
  const { isLoading: createLoading } = useResponse({
    response: responseOfCreate,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallback,
  });

  return (
    <div
      className="modal show"
      style={{ display: 'block', position: 'initial' }}
    >
      <Form onSubmit={onSubmitHandler}>
        <Modal show={show} onHide={handleClose}>
          <Modal.Header closeButton>
            <Modal.Title className="mb-0">
              {optionItem ? 'Edit Slot Option' : 'New Slot Option'}
              {optionItem ? (
                <p className="c-grey">
                  *Any update would only reflect only for the new schedule and
                  not for existing one
                </p>
              ) : (
                <p className="c-grey">
                  A slot would also be created for all existing schedules
                </p>
              )}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body className="pb-2">
            {!optionItem?.isAllDay && (
              <>
                <Input
                  label="Name"
                  name="name"
                  placeholder="Option Name"
                  type="text"
                  register={register}
                  errors={errors}
                  required={
                    role === ROLES.admin
                      ? false
                      : hasValidationRules('name', CREATE_SLOT_OPTION)
                  }
                />
                <div>
                  <TimeSelector
                    name="startTime"
                    label="Start Time"
                    minuteOptions={MinuteOptions}
                    errors={errors}
                    defaultTime={getFormattedTime('startTime')}
                    required={
                      role === ROLES.admin
                        ? false
                        : hasValidationRules('startTime', CREATE_SLOT_OPTION)
                    }
                    onTimeChange={(name, dayTime) =>
                      updateTime(name, setValue, dayTime)
                    }
                  />
                  <TimeSelector
                    name="endTime"
                    label="End Time"
                    minuteOptions={MinuteOptions}
                    defaultTime={getFormattedTime('endTime')}
                    errors={errors}
                    required={
                      role === ROLES.admin
                        ? false
                        : hasValidationRules('endTime', CREATE_SLOT_OPTION)
                    }
                    onTimeChange={(name, dayTime) =>
                      updateTime(name, setValue, dayTime)
                    }
                  />
                </div>
              </>
            )}

            <Input
              label="Quantity"
              name="quantity"
              placeholder="Quantity"
              type="number"
              register={register}
              required={
                role === ROLES.admin
                  ? false
                  : hasValidationRules('quantity', CREATE_SLOT_OPTION)
              }
              errors={errors}
            />
            {/* {optionItem &&
            !optionItem.isAllDay &&
            optionItem?.isDefault === true ? (
              <Form.Check
                type="checkbox"
                id={`default-checkbox`}
                label={`Set as default?`}
                disabled={true}
                {...register('isDefault')}
                className="ps-0"
              />
            ) : !optionItem?.isAllDay ? (
              <Form.Check
                type="checkbox"
                id={`default-checkbox`}
                label={`Set as default?`}
                {...register('isDefault')}
                className="ps-0"
              />
            ) : null} */}
            {!optionItem?.id && (
              <Checkbox
                name={'updateExistingSchedule'}
                label={'Enable this slot for existing schedule'}
                register={register}
                errors={errors}
                className="no-checkbox-padding"
              />
            )}
          </Modal.Body>

          <Modal.Footer>
            <Button
              disabled={updateLoading || createLoading}
              className="modal-btn"
              variant="primary"
              type="submit"
              onClick={onSubmitHandler}
            >
              {updateLoading || createLoading ? 'Saving...' : 'Save'}
            </Button>
          </Modal.Footer>
        </Modal>
      </Form>
    </div>
  );
}

export default SlotOptionModal;
