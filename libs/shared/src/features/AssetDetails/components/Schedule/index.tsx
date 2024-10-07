// import 'react-calendar/dist/Calendar.css';
import '@/assets/style/calendor';

import { AssestTypes, AssetTabsType } from '@/types';
import { Button, Col, Container, Form, Row } from '@/React-Bootstrap';
import { ScheduleDays, SchedulePathUrl, ScheduleType } from '../../types';
import {
  areDatesEqual,
  checkIfDateValid,
  isDateInRange,
  setClassToCell,
} from '../../constant/static';
import {
  useAddAssetScheduleMutation,
  useGetAssetScheduleMutation,
} from '@/service/assetScheduleApi';
import { useEffect, useState } from 'react';

import Calendar from 'react-calendar';
import Input from '@/elements/Input';
import { ASSET_SCHDULE } from '../../constant/option.validation';
import { ROLES } from '@/features/authentication/types';
import ScheduleDate from '../modals/ScheduleDate';
import { hasValidationRules } from 'lib/helper/functional';
import moment from 'moment';
import { showToast } from '@/toast';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

type ValuePiece = Date | null;

type Value = [ValuePiece, ValuePiece];

type ScheduleCalProp = {
  typeOfAsset: AssestTypes;
  slug: string;
  assetId: string;
  role: ROLES;
  activeTab?: AssetTabsType | string;
};

const Schedule = ({
  assetId,
  typeOfAsset,
  slug,
  role,
  activeTab,
}: ScheduleCalProp) => {
  const [clickedDate, setClickedDate] = useState<Date | string>('');
  const [clickedDateId, setClickedDateId] = useState<string>('');

  const [getAssetSchedule, responseOfSchedule] = useGetAssetScheduleMutation();
  const [addAssetSchedule, responseOfAdd] = useAddAssetScheduleMutation();
  const [prevStartDate, setPrevStartDate] = useState<Date | string>();
  const [prevEndDate, setPrevEndDate] = useState<Date | string>();
  const [startDate, setStartDate] = useState<Date | string>();
  const [endDate, setEndDate] = useState<Date | string>();
  const [scheduleUrl, setScheduleUrl] = useState<string>();
  // const [assetId, setAssetId] = useState<string>();
  const [scheduleRange, setScheduleRange] = useState<Value>([
    new Date() as Date,
    new Date() as Date,
  ]);
  const [activeStartDate, setActiveStartDate] = useState(new Date());
  const [showDateModal, setShowDateModal] = useState<boolean>(false);
  const [dateArray, setDateArray] = useState<ScheduleDays[]>([]);

  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(ASSET_SCHDULE),
    shouldFocusError: true,
  });

  const onSubmitHandler = handleSubmit((bodyData: ScheduleType) => {
    if (
      prevEndDate &&
      prevStartDate &&
      areDatesEqual(new Date(bodyData.startDate), new Date(prevStartDate)) &&
      areDatesEqual(new Date(bodyData.endDate), new Date(prevEndDate))
    ) {
      return;
    }
    const isValid = checkIfDateValid(
      new Date(bodyData.startDate),
      new Date(bodyData.endDate),
    );

    if (!isValid) {
      showToast('Range must be less than 91 days', 'error');
      prevStartDate &&
        setValue('startDate', moment(prevStartDate).format('YYYY-MM-DD'));
      prevEndDate &&
        setValue('endDate', moment(prevEndDate).format('YYYY-MM-DD'));
      return;
    } else {
      setPrevStartDate(bodyData.startDate);
      setPrevEndDate(bodyData.endDate);
    }

    if (scheduleUrl) {
      addAssetSchedule({
        url: scheduleUrl,
        body: {
          startDate: moment(bodyData.startDate).format('YYYY-MM-DD'),
          endDate: moment(bodyData.endDate).format('YYYY-MM-DD'),
        },
      });
    }
  });

  const checkDateExist = (date: Date, dateArray: ScheduleDays[]) => {
    dateArray.find((x) => {
      if (
        date.getDay() === new Date(x.date).getDay() &&
        date.getMonth() === new Date(x.date).getMonth() &&
        date.getDate() === new Date(x.date).getDate()
      ) {
        setClickedDate(date);
        setClickedDateId(x.id);
        return true;
      }
    });
    setClickedDate(date);
    if (startDate && endDate && isDateInRange(date, startDate, endDate)) {
      setShowDateModal(true);
    }
  };

  const handleClose = (val: boolean) => {
    if (!val) {
      setClickedDate('');
      setClickedDateId('');
      setShowDateModal(false);
      if (assetId && scheduleUrl) {
        getAssetSchedule({ url: scheduleUrl });
      }
    }
  };

  useEffect(() => {
    if (assetId && scheduleUrl) {
      getAssetSchedule({ url: scheduleUrl });
    }
  }, [assetId, scheduleUrl]);

  useEffect(() => {
    if (responseOfSchedule.isSuccess) {
      if (responseOfSchedule.data && responseOfSchedule.data.data) {
        setStartDate(
          moment(responseOfSchedule.data.data.startDate).format('YYYY-MM-DD'),
        );
        setPrevStartDate(
          moment(responseOfSchedule.data.data.startDate).format('YYYY-MM-DD'),
        );
        setPrevEndDate(
          moment(responseOfSchedule.data.data.endDate).format('YYYY-MM-DD'),
        );
        setEndDate(responseOfSchedule.data.data.endDate);
        setDateArray(responseOfSchedule.data.data.days);
        setActiveStartDate(new Date(responseOfSchedule.data.data.startDate));
      }
    }
  }, [responseOfSchedule]);

  useEffect(() => {
    const urlTemplate = SchedulePathUrl[typeOfAsset];
    if (activeTab === AssetTabsType.schedule) {
      setScheduleUrl(urlTemplate);
    }
  }, [activeTab]);

  useEffect(() => {
    if (
      startDate &&
      endDate &&
      checkIfDateValid(new Date(startDate), new Date(endDate))
    ) {
      setValue('startDate', moment(startDate).format('YYYY-MM-DD'));
      setValue('endDate', moment(endDate).format('YYYY-MM-DD'));
      setScheduleRange([startDate as Date, endDate as Date]);
    } else {
      setStartDate(scheduleRange[0] as Date);
      setEndDate(scheduleRange[1] as Date);
      scheduleRange[0] &&
        setValue('startDate', moment(scheduleRange[0]).format('YYYY-MM-DD'));
      scheduleRange[1] &&
        setValue('endDate', moment(scheduleRange[1]).format('YYYY-MM-DD'));
    }
  }, [startDate, endDate]);

  useEffect(() => {
    if (assetId) {
      const url = scheduleUrl && scheduleUrl.replace('{id}', assetId || '');
      setScheduleUrl(url);
    }
  }, [assetId]);

  useEffect(() => {
    if (responseOfAdd.isError) {
      if ('data' in responseOfAdd.error) {
        showToast(responseOfAdd.error.data.message, 'error');
        return;
      }
    }
    if (responseOfAdd.isSuccess) {
      if (responseOfAdd.data.message) {
        // dispatch(setPageLoader(false));
        showToast(responseOfAdd.data.message, 'success');
      }
    }
  }, [responseOfAdd]);

  return (
    <div>
      <Container fluid className="product-table form-card">
        <Form onSubmit={onSubmitHandler}>
          <div className="header-with-btn mb-4">
            <h2 className="admin-section-title">Select a Date Range</h2>
            {role !== ROLES.admin && (
              <Button
                variant="primary"
                className="me-0"
                type="submit"
                onClick={onSubmitHandler}
              >
                Save
              </Button>
            )}
          </div>
          <Row>
            <Col lg={5}>
              <Input
                name="startDate"
                errors={errors}
                placeholder="Select a Start Date"
                type="Date"
                label="Select a Start Date"
                register={register}
                disabled={role === ROLES.admin}
                defaultValue={moment(startDate).format('YYYY-MM-DD')}
                onChange={(date: Date) => {
                  setStartDate(date);
                }}
                required={hasValidationRules('startDate', ASSET_SCHDULE)}
              />
              <Input
                name="endDate"
                errors={errors}
                placeholder="Select a End Date"
                type="Date"
                label="Select a End Date"
                register={register}
                disabled={role === ROLES.admin}
                defaultValue={moment(endDate).format('YYYY-MM-DD')}
                required={hasValidationRules('endDate', ASSET_SCHDULE)}
                onChange={(date: Date) => {
                  if (
                    startDate &&
                    checkIfDateValid(new Date(startDate), new Date(date))
                  ) {
                    setEndDate(date);
                  }
                }}
              />
            </Col>

            <Col lg={7}>
              <Calendar
                //selectRange={true}
                onClickDay={(e) => {
                  checkDateExist(e, dateArray);
                }}
                tileClassName={({ date }) => {
                  return setClassToCell(date, dateArray);
                }}
                calendarType="iso8601"
                value={scheduleRange}
                showDoubleView={true}
                // showNeighboringMonth={false}

                goToRangeStartOnSelect={false}
                activeStartDate={activeStartDate}
                onActiveStartDateChange={(data) => {
                  if (data.action !== 'onChange') {
                    setActiveStartDate(data.activeStartDate as Date);
                  }
                }}
              />
            </Col>
          </Row>
        </Form>
        {clickedDate && assetId && (
          <ScheduleDate
            typeOfAsset={typeOfAsset}
            date={new Date(clickedDate)}
            dateId={clickedDateId}
            show={showDateModal}
            setShow={handleClose}
            assetId={assetId}
            role={role}
          />
        )}
      </Container>
    </div>
  );
};

export default Schedule;
