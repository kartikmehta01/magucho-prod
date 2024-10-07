import { Button, Col, Form, Modal, Row } from '@/React-Bootstrap';
import {
  DayPriceOption,
  DayPriceOptionResp,
  DaySlotOptionResp,
  DayStatus,
  DayStatusOption,
  SchedulePathUrl,
  ScheduledSlotPathUrl,
  ScheduledSlotResp,
} from '@/features/AssetDetails/types';
import {
  EDIT_OPTIONS,
  EDIT_SCHEULED_SLOT_OPTIONS,
} from '@/features/AssetDetails/constant/option.validation';
import {
  MinuteOptions,
  compareFilteredData,
  getErrorMessage,
  updatePriceOptions,
  updateTime,
} from '@/features/AssetDetails/constant/static';
import TimeSelector, { TimeSlectorType } from '@/components/TimeSelector';
import {
  capitalizeFirstLetter,
  checkRegularPriceValidation,
  convertTime24ToISO,
  hasValidationRules,
} from 'lib/helper/functional';
import {
  useEditDaySlotOptionMutation,
  useGetDaySlotOptionDetailMutation,
} from '@/service/assetScheduleApi';
import { useEffect, useState } from 'react';

import Checkbox from '@/elements/CheckBox';
import Input from '@/elements/Input';
import { ROLES } from '@/features/authentication/types';
import { RegularPriceValidationMessageProvider } from '@/features/priceOptions/constant/static';
import Select from '@/elements/Select';
import { findChangedProperties } from '@/features/vendor/constants';
import moment from 'moment';
import { showToast } from '@/toast';
import { useForm } from 'react-hook-form';
// import { useGetPriceOptionsMutation } from '@/service/priceOptionApi';
import { yupResolver } from '@hookform/resolvers/yup';

type scheduleProp = {
  assetId: string;
  dateId?: string;
  show: boolean;
  setShow: React.Dispatch<React.SetStateAction<boolean>>;
  role: ROLES;
  typeOfAsset: string;
  optionItem?: DaySlotOptionResp;
  clickedId?: string;
  setSaveClicked: React.Dispatch<React.SetStateAction<boolean>>;
  onClose(): void;
  minPrice?: number;
  maxPrice?: number;
};

export default function ScheduleSlotModal({
  assetId,
  dateId,
  show,
  setShow,
  role,
  typeOfAsset,
  optionItem,
  setSaveClicked,
  onClose,
  minPrice = 0,
  maxPrice,
}: scheduleProp) {
  const [dateOptionUrl, setDateOptionUrl] = useState<string>();
  const [editDateOptionUrl, setEditDateOptionUrl] = useState<string>();
  const [statusNotAvailable, setSatusNotAvailable] = useState<boolean>(false);
  const [getDaySlotOptionDetail, dateResponse] =
    useGetDaySlotOptionDetailMutation();
  const [editDaySlotOption, editScheduleResponse] =
    useEditDaySlotOptionMutation();
  const [listOfElements, setListOfElements] = useState<DayPriceOption[]>([]);
  const [asset, setAsset] = useState<ScheduledSlotResp>();
  const [externalErrorIds, setExternalErrorIds] = useState<string[]>([]);

  const {
    register,
    setValue,
    getValues,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(EDIT_SCHEULED_SLOT_OPTIONS),
    shouldFocusError: true,
  });

  const onSubmitHandler = handleSubmit((bodyData) => {
    if (minPrice >= 0 && maxPrice && bodyData.priceOptions?.length) {
      const editPriceOptionIds = bodyData.priceOptions.reduce<string[]>(
        (acc, item) => {
          if (
            item?.id &&
            !checkRegularPriceValidation({
              minPrice,
              maxPrice,
              regularPrice: item?.price,
            })
          ) {
            acc.push(item?.id);
          }

          return acc;
        },
        [],
      );
      if (editPriceOptionIds?.length) {
        setExternalErrorIds(editPriceOptionIds);
        return;
      } else {
        setExternalErrorIds([]);
      }
    }
    const getChangedProps = findChangedProperties(optionItem, bodyData);
    if (role === ROLES.admin) {
      handleClose();
      return;
    }
    let priceOptionArray = bodyData?.priceOptions
      ? [...bodyData?.priceOptions]
      : [];
    let flteredPriceOptions = priceOptionArray?.filter(
      (el: DayPriceOptionResp) => {
        if (asset?.priceOptions) {
          let option = asset?.priceOptions.find((item) => item?.id === el?.id);
          if (Object.keys(findChangedProperties(option, el))?.length) {
            if (el.name) {
              delete el.name;
            }
            return el;
          }
        }
      },
    );
    let newBodyData = {
      ...getChangedProps,
      priceOptions: flteredPriceOptions,
    } as any;
    if (
      Object.keys(getChangedProps)?.length === 0 &&
      flteredPriceOptions?.length === 0
    ) {
      handleClose();
      return;
    }
    let filtered: any = {
      status: newBodyData?.status,
      startTime: convertTime24ToISO(newBodyData?.startTime),
      endTime: convertTime24ToISO(newBodyData?.endTime),
      quantity: newBodyData.quantity,
    };

    if (newBodyData.priceOptions?.length) {
      filtered = {
        ...filtered,
        priceOptions: newBodyData.priceOptions,
      };
    }

    if (dateId && editDateOptionUrl) {
      if (compareFilteredData(filtered, asset)) {
        handleClose();
        return;
      }

      editDaySlotOption({ url: editDateOptionUrl, body: filtered });
    } else if (dateOptionUrl && !dateId) {
      // filtered.date = bodyData.;
      if (filtered.status === DayStatus.AVAILABLE && !filtered.priceOptions) {
        handleClose();
        return;
      }
    }
  });

  const setFormattedTime = (time: keyof DaySlotOptionResp) => {
    if (
      time &&
      (time === 'startTime' || time === 'endTime') &&
      optionItem &&
      optionItem[time]
    ) {
      setValue(time, optionItem[time]);
    }
  };

  useEffect(() => {
    if (dateId && editDateOptionUrl) {
      getDaySlotOptionDetail({ url: editDateOptionUrl });
    }
  }, [dateId, editDateOptionUrl]);

  useEffect(() => {
    if (
      dateId &&
      editDateOptionUrl &&
      listOfElements &&
      listOfElements.length
    ) {
      getDaySlotOptionDetail({ url: editDateOptionUrl });
    }
  }, [editDateOptionUrl, listOfElements]);

  useEffect(() => {
    const url2 = SchedulePathUrl[typeOfAsset].replace('{id}', assetId);
    setDateOptionUrl(url2);
  }, [show]);

  useEffect(() => {
    if (dateId) {
      const urlDayTemplate = ScheduledSlotPathUrl[typeOfAsset];
      const url = urlDayTemplate && urlDayTemplate.replace('{id}', dateId);
      setEditDateOptionUrl(url);
    }
  }, [dateId, show]);

  const handleClose = () => {
    setEditDateOptionUrl('');
    reset({});
    setListOfElements([]);
    setShow(false);
    onClose();
  };

  useEffect(() => {
    if (statusNotAvailable) {
      listOfElements && setValue('priceOptions', listOfElements);
    }
  }, [statusNotAvailable]);

  useEffect(() => {
    if (dateResponse.isError) {
      if ('data' in dateResponse.error) {
        showToast(dateResponse.error.data.message, 'error');
        return;
      }
    }
    if (dateResponse.isSuccess) {
      if ('data' in dateResponse.data && dateResponse.data.data) {
        if (dateResponse.data.data.status === DayStatus.NOT_AVAILABLE) {
          setValue('status', dateResponse.data.data.status);
          setSatusNotAvailable(true);
        }
        setAsset(dateResponse.data.data);
        setValue('status', dateResponse.data.data.status);
        setValue('quantity', dateResponse.data.data.quantity);

        setFormattedTime('startTime');
        setFormattedTime('endTime');
        if (dateResponse.data.data?.priceOptions) {
          updatePriceOptions(
            dateResponse.data.data?.priceOptions,
            dateResponse.data.data?.priceOptions,
            setValue,
          );
        }
        const elements: DayPriceOption[] | undefined = getValues(
          'priceOptions',
        ) as DayPriceOption[];
        if (elements) {
          setListOfElements(elements);
        }
      }
    }
  }, [dateResponse]);

  useEffect(() => {
    if (editScheduleResponse.isError) {
      if ('data' in editScheduleResponse.error) {
        showToast(editScheduleResponse.error.data.message, 'error');
        return;
      }
    }
    if (editScheduleResponse.isSuccess) {
      if (editScheduleResponse.data.message) {
        showToast(editScheduleResponse.data.message, 'success');
        setSaveClicked(true);
        handleClose();
      }
    }
  }, [editScheduleResponse]);

  const getFormattedTime = (
    time: keyof DaySlotOptionResp,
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

  useEffect(() => {
    if (optionItem) {
      setValue('startTime', optionItem?.startTime);
      setValue('endTime', optionItem?.endTime);
      setValue('isAllDay', optionItem?.isAllDay);
    }
  }, [optionItem]);

  return (
    <div
      className="modal show"
      style={{ display: 'block', position: 'initial' }}
    >
      <Form onSubmit={onSubmitHandler}>
        <Modal show={show} onHide={handleClose} lg={10}>
          <Modal.Header closeButton>
            <Modal.Title>Edit Slot</Modal.Title>
          </Modal.Header>

          <Modal.Body>
            <div>
              {!optionItem?.isAllDay && (
                <>
                  <TimeSelector
                    name="startTime"
                    label="Start Time"
                    minuteOptions={MinuteOptions}
                    errors={errors}
                    defaultTime={getFormattedTime('startTime')}
                    required={
                      role === ROLES.admin
                        ? false
                        : hasValidationRules(
                            'startTime',
                            EDIT_SCHEULED_SLOT_OPTIONS,
                          )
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
                        : hasValidationRules(
                            'endTime',
                            EDIT_SCHEULED_SLOT_OPTIONS,
                          )
                    }
                    onTimeChange={(name, dayTime) =>
                      updateTime(name, setValue, dayTime)
                    }
                  />
                </>
              )}
              <Input
                label="Quantity"
                name="quantity"
                placeholder="quantity"
                type="number"
                register={register}
                required={
                  role === ROLES.admin
                    ? false
                    : hasValidationRules('quantity', EDIT_SCHEULED_SLOT_OPTIONS)
                }
                errors={errors}
              />
            </div>
            <Select
              label="Status"
              name="status"
              options={DayStatusOption}
              register={register}
              required={hasValidationRules('status', EDIT_OPTIONS)}
              errors={errors}
              disabled={role === ROLES.admin}
              onChange={(val: string) => {
                if (val === DayStatus.AVAILABLE) {
                  setSatusNotAvailable(false);
                } else {
                  setSatusNotAvailable(true);
                }
              }}
            />

            {listOfElements &&
              listOfElements.map((item, index) => (
                <Col key={item.priceOptionId}>
                  {item.id && (
                    <>
                      <div className="price-update-with-toggle-parent">
                        <div className="price-update-input">
                          <Input
                            label={`${item.name}`}
                            name={`priceOptions.${index}.price`}
                            placeholder="Price"
                            externalError={
                              externalErrorIds?.includes(item?.id ?? '')
                                ? `${capitalizeFirstLetter(
                                    item.name ?? '',
                                  )} ${RegularPriceValidationMessageProvider(
                                    'price',
                                  )}`
                                : ''
                            }
                            required={hasValidationRules(
                              'priceOptions',
                              EDIT_OPTIONS,
                            )}
                            type="number"
                            defaultValue={item.price}
                            register={register}
                            disabled={
                              statusNotAvailable || role === ROLES.admin
                            }
                            errors={errors}
                          />
                        </div>
                        <div className="price-update-toggle">
                          <Checkbox
                            register={register}
                            defaultChecked={item.isActive}
                            id={`priceOptions.${index}.isActive`}
                            name={`priceOptions.${index}.isActive`}
                            className="form-check-padding-l-0"
                            label="Is Active"
                          />
                        </div>
                      </div>
                      {errors['priceOptions'] && (
                        <p className="text-danger mt-2">
                          {getErrorMessage({ index, errors })}
                        </p>
                      )}
                    </>
                  )}
                </Col>
              ))}
            {errors?.priceOptions?.root?.message && (
              <p className="text-danger mt-2">
                {errors?.priceOptions?.root?.message}
              </p>
            )}
          </Modal.Body>

          <Modal.Footer>
            <Button
              variant="primary"
              className="modal-btn"
              type="submit"
              onClick={onSubmitHandler}
            >
              {role === ROLES.admin ? 'Close' : 'Save'}
            </Button>
          </Modal.Footer>
        </Modal>
      </Form>
    </div>
  );
}
