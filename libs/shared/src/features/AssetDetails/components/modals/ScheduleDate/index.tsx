import { Button, Col, Form, Modal } from '@/React-Bootstrap';
import {
  DateSchedule,
  DayPriceOption,
  DaySchedulePathUrl,
  DayStatus,
  DayStatusOption,
  SchedulePathUrl,
} from '@/features/AssetDetails/types';
import {
  useAddScheduleToDateMutation,
  useEditScheduleToDateMutation,
  useGetScheduleToDateMutation,
} from '@/service/assetScheduleApi';
import { useEffect, useState } from 'react';

import { AssestTypes } from 'types/asset';
import { EDIT_OPTIONS } from '@/features/AssetDetails/constant/option.validation';
import { FieldErrors } from 'react-hook-form';
import Input from '@/elements/Input';
import { ROLES } from '@/features/authentication/types';
import Select from '@/elements/Select';
import { hasValidationRules } from 'lib/helper/functional';
import moment from 'moment';
import { showToast } from '@/toast';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  filterOutOptions,
  updatePriceOptions,
} from '@/features/AssetDetails/constant/static';

interface ErrorMessageProps {
  index: number;
  errors: FieldErrors;
}

type scheduleProp = {
  date: Date;
  assetId: string;
  dateId?: string;
  show: boolean;
  setShow: (val: boolean) => void;
  typeOfAsset: AssestTypes;
  role: ROLES;
};

export default function ScheduleDate({
  date,
  assetId,
  dateId,
  show,
  setShow,
  role,
  typeOfAsset,
}: scheduleProp) {
  const [dateOptionUrl, setDateOptionUrl] = useState<string>();
  const [editDateOptionUrl, setEditDateOptionUrl] = useState<string>();
  const [statusNotAvailable, setSatusNotAvailable] = useState<boolean>(false);
  const [getScheduleToDate, dateResponse] = useGetScheduleToDateMutation();
  const [addScheduleToDate, newScheduleResponse] =
    useAddScheduleToDateMutation();
  const [editScheduleToDate, editScheduleResponse] =
    useEditScheduleToDateMutation();
  const [listOfElements, setListOfElements] = useState<DayPriceOption[]>([]);
  const [asset, setAsset] = useState<DateSchedule>();

  const {
    register,
    setValue,
    getValues,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(EDIT_OPTIONS),
    shouldFocusError: true,
  });

  const onSubmitHandler = handleSubmit((bodyData) => {
    if (role === ROLES.admin) {
      handleClose();
      return;
    }
    if (bodyData.priceOptions) {
      bodyData.priceOptions = filterOutOptions(
        listOfElements,
        bodyData.priceOptions,
      );
    }

    let filtered: any = {
      status: bodyData.status,
    };

    if (bodyData.priceOptions?.length) {
      filtered = {
        ...filtered,
        priceOptions: bodyData.priceOptions,
      };
    }

    if (dateId && editDateOptionUrl) {
      if (asset && filtered.status === asset.status && !filtered.priceOptions) {
        handleClose();
        return;
      }
      editScheduleToDate({ url: editDateOptionUrl, body: filtered });
    } else if (dateOptionUrl && !dateId) {
      filtered.date = bodyData.date;
      if (filtered.status === DayStatus.AVAILABLE && !filtered.priceOptions) {
        handleClose();
        return;
      }
      addScheduleToDate({ url: dateOptionUrl, body: filtered });
    }
  });

  useEffect(() => {
    if (dateId && editDateOptionUrl) {
      getScheduleToDate({ url: editDateOptionUrl });
    }
  }, [date, dateId, editDateOptionUrl]);

  useEffect(() => {
    const url2 = SchedulePathUrl[typeOfAsset].replace('{id}', assetId);
    setDateOptionUrl(url2);
  }, [show]);

  useEffect(() => {
    if (dateId) {
      const urlDayTemplate = DaySchedulePathUrl[typeOfAsset];
      const url = urlDayTemplate && urlDayTemplate.replace('{id}', dateId);
      setEditDateOptionUrl(url);
    }
  }, [dateId, show]);

  useEffect(() => {
    if (
      dateId &&
      editDateOptionUrl &&
      listOfElements &&
      listOfElements.length
    ) {
      getScheduleToDate({ url: editDateOptionUrl });
    }
  }, [editDateOptionUrl, listOfElements]);

  useEffect(() => {
    if (date) {
      setValue('date', moment(date).format('YYYY-MM-DD'));
    }
  }, [date]);

  const handleClose = () => {
    setEditDateOptionUrl('');
    reset({});
    setListOfElements([]);
    setShow(false);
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
        // dispatch(setPageLoader(false));
        if (dateResponse.data.data.status === DayStatus.NOT_AVAILABLE) {
          setValue('status', dateResponse.data.data.status);
          setSatusNotAvailable(true);
        }
        setAsset(dateResponse.data.data);
        setValue('status', dateResponse.data.data.status);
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
    if (newScheduleResponse.isError) {
      if ('data' in newScheduleResponse.error) {
        showToast(newScheduleResponse.error.data.message, 'error');
        return;
      }
    }
    if (newScheduleResponse.isSuccess) {
      if (newScheduleResponse.data.message && listOfElements.length > 0) {
        // dispatch(setPageLoader(false));
        showToast(newScheduleResponse.data.message, 'success');
        handleClose();
      }
    }
  }, [newScheduleResponse]);

  useEffect(() => {
    if (editScheduleResponse.isError) {
      if ('data' in editScheduleResponse.error) {
        showToast(editScheduleResponse.error.data.message, 'error');
        return;
      }
    }
    if (editScheduleResponse.isSuccess) {
      if (editScheduleResponse.data.message) {
        // dispatch(setPageLoader(false));
        showToast(editScheduleResponse.data.message, 'success');
        handleClose();
      }
    }
  }, [editScheduleResponse]);

  const getErrorMessage = ({ index, errors }: ErrorMessageProps) => {
    const errorToShare = errors['priceOptions'];
    if (errorToShare && Array.isArray(errorToShare) && errorToShare[index]) {
      const message = errorToShare[index]?.price?.message;
      return message;
    } else {
      return errorToShare?.message;
    }
  };

  return (
    <div
      className="modal show"
      style={{ display: 'block', position: 'initial' }}
    >
      <Form onSubmit={onSubmitHandler}>
        <Modal show={show} onHide={handleClose} lg={10}>
          <Modal.Header closeButton>
            <Modal.Title>{date.toDateString()} Price option</Modal.Title>
          </Modal.Header>

          <Modal.Body>
            <Input
              label="Date"
              name="date"
              placeholder="Date"
              type="date"
              disabled={true}
              defaultValue={moment(date).format('YYYY-MM-DD')}
              register={register}
              errors={errors}
              required={hasValidationRules('date', EDIT_OPTIONS)}
            />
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
                  <Input
                    label={`${item.name}`}
                    name={`priceOptions.${index}.price`}
                    placeholder="Price"
                    required={hasValidationRules('priceOptions', EDIT_OPTIONS)}
                    type="number"
                    defaultValue={item.price}
                    register={register}
                    disabled={statusNotAvailable || role === ROLES.admin}
                    errors={errors}
                  />
                  {errors['priceOptions'] && (
                    <p className="text-danger mt-2">
                      {getErrorMessage({ index, errors })}
                    </p>
                  )}
                </Col>
              ))}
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
