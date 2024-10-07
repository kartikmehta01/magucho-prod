'use client';

import 'react-datepicker/dist/react-datepicker.css';
import '@/assets/style/vendor-schedule.scss';

import { Container, Tooltip } from '@/React-Bootstrap';
import { memo, useEffect, useMemo } from 'react';

import { AssestTypes } from 'types/asset';
import { ROLES } from '@/features/authentication/types';
import ScheduleHeader from '@/features/AssetDetails/components/SlotSchedule/ScheduleHeader';
import { SchedulePathUrl } from '@/features/AssetDetails/types';
import SlotSchedule from './SlotSchedule';
import { useGetSlotScheduleTypeQuery } from '@/service/assetScheduleApi';
import { useGetCommissionMutation } from '@/service/priceOptionApi';
import { commissionUrl } from '@/features/priceOptions/types';
import useResponse from 'hooks/useResponse';
import DetailsCard from '@/components/DetailsCard';

interface IVendorScheduleProps {
  typeOfAsset: AssestTypes;
  role: ROLES;
  id: string;
  refetchAsset?: () => void;
}

const VendorSchedule = ({
  typeOfAsset,
  role,
  id,
  refetchAsset,
}: IVendorScheduleProps) => {
  const [getCommision, response] = useGetCommissionMutation();
  const { data, refetch } = useGetSlotScheduleTypeQuery(
    {
      url: SchedulePathUrl[typeOfAsset].replace('{id}', id),
    },
    {
      skip: !id,
    },
  );
  function getUrl(typeOfAsset: AssestTypes | string) {
    if (typeof typeOfAsset === 'string' && typeOfAsset in commissionUrl) {
      return commissionUrl[typeOfAsset as AssestTypes];
    }
  }

  const isDisabled = useMemo(() => {
    const hasSchedule = data && data.schedule && data.schedule.length > 0;
    if (!hasSchedule) return false;
    const allHistorical = data.schedule.every((item) => item.isHistorical);
    return !allHistorical;
  }, [data]);
  const { data: commissionData } = useResponse({
    response,
  });
  useEffect(() => {
    const url = getUrl(typeOfAsset);
    if (url && id) {
      getCommision({ url, id });
    }
  }, [typeOfAsset, id]);

  const renderTooltip = (props: any) => (
    <Tooltip id="button-tooltip" {...props}>
      <ul className="type-bullet small-font my-3 pe-2">
        <li>Single Day Non-Recurring: A one-time event on a specific date.</li>
        <li>
          Single Day Recurring: Daily sessions that repeat at the same time
          every day.
        </li>
        <li>
          Multi-Day Non-Recurring: Sessions spanning consecutive days but not
          repeating.
        </li>
        <li>
          Multi-Day Recurring: Sessions spanning multiple days and repeating at
          specified time slots. You can select multiple instances of these
          recurring sessions.
        </li>
      </ul>
    </Tooltip>
  );

  const renderTooltipStep2 = (props: any) => (
    <Tooltip id="button-tooltip" {...props}>
      <ul className="type-bullet small-font my-3 pe-2">
        <li>Disable: Disable the selected date on the calendar.</li>
        <li>
          View Bookings: Access the bookings associated with the selected date.
        </li>
        <li>Delete: Remove the selected date from the calendar.</li>
        <li>
          Actions: Options to perform actions such as editing, viewing bookings,
          viewing waitlist users, and canceling the slot.
        </li>
      </ul>
    </Tooltip>
  );

  return (
    <Container fluid className="product-table form-card">
      <DetailsCard
        heading={`Define the schedule for your :assetType sessions. Follow these steps
        to set up your ${typeOfAsset} schedule:`}
        typeOfAsset={typeOfAsset}
        step1Heading="Step 1:"
        renderTooltipStep1={renderTooltip}
        renderTooltipStep2={renderTooltipStep2}
        step2Heading="Step 2:"
        step1Text="Start by choosing the Duration & Recurring
            Frequency for your :assetType. You have several options to choose
            from:"
        step2Text="After configuring the Duration & Recurring
            Frequency, proceed to define the actual dates and time slots for
            your sessions. This is what users will see on the platform."
      />
      <div className="box-with-bg">
        <h2 className="admin-section-title">
          Step 1. Configuring Schedule Settings
        </h2>
      </div>
      <ScheduleHeader
        disabledAllActions={role === ROLES.admin}
        typeOfAsset={typeOfAsset}
        id={id}
        refetchData={refetch}
        slotScheduleData={data}
        isDisabled={isDisabled}
      />
      <div className="box-with-bg">
        <h2 className="admin-section-title">
          Step 2. Setup Dates and Timeslots
        </h2>
      </div>
      <div className="schedule-calendor-section">
        <SlotSchedule
          minPrice={commissionData?.minPrice}
          maxPrice={commissionData?.maxPrice}
          disabledAllActions={role === ROLES.admin}
          isSave={!isDisabled}
          typeOfAsset={typeOfAsset}
          role={role}
          id={id}
          slotScheduleData={data}
          refetchAsset={refetchAsset}
        />
      </div>
    </Container>
  );
};

export default memo(VendorSchedule);
