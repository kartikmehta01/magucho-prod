import '@/assets/style/calendor';
import { useEffect, useRef, useState } from 'react';
import { AssestTypes } from '@/types';
import { ROLES } from '@/features/authentication/types';
import { SlotScheduleResp } from '../../types';
import { Container, Col, Row } from '@/React-Bootstrap';
import ScheduleHeader from './ScheduleHeader';
import ScheduleCalender from './ScheduleCalender';
import ScheduleDates from './ScheduleDates';
import DaySlotTable from './DaySlotTable';

type SlotScheduleProp = {
  typeOfAsset: AssestTypes;
  slug: string;
  role: ROLES;
  id: string;
};

export default function SlotSchedule({
  typeOfAsset,
  slug,
  role,
  id,
}: SlotScheduleProp) {
  const [scheduleData, setScheduleData] = useState<SlotScheduleResp>(
    {} as SlotScheduleResp,
  );
  const targetRef = useRef<HTMLDivElement>(null);
  const [clickedDateId, setClickedDateId] = useState<string>('');
  const [showTable, setShowTable] = useState<boolean>(false);
  const [refetch, setRefetch] = useState<boolean>(true);
  const [scrollTo, setScrollTo] = useState<boolean>(true);

  useEffect(() => {
    if (refetch) {
      setShowTable(false);
    }
  }, [refetch]);

  useEffect(() => {
    if (scrollTo) {
      if (targetRef.current) {
        targetRef.current.scrollIntoView({
          behavior: 'smooth',
        });
      }
      setScrollTo(false);
    }
  }, [scrollTo]);

  return (
    <>
      <Container fluid className="product-table form-card">
        {/* <ScheduleHeader
          typeOfAsset={typeOfAsset}
          id={id}
          role={role}
          refetch={refetch}
          setRefetch={setRefetch}
          setSchedule={setScheduleData}
        /> */}
        <div className="divider" />
        <Row className="schedule-calendor-section">
          <Col className="schedule-scroller">
            <ScheduleDates
              scheduleData={scheduleData}
              role={role}
              typeOfAsset={typeOfAsset}
              id={id}
              setRefetch={setRefetch}
            />
          </Col>
          <Col>
            <ScheduleCalender
              scheduleData={scheduleData}
              setRefetch={setRefetch}
              setShowTable={setShowTable}
              setClickedDateId={setClickedDateId}
              setScrollTo={setScrollTo}
            />
          </Col>
        </Row>
        {showTable && clickedDateId && (
          <div ref={targetRef}>
            <DaySlotTable
              typeOfAsset={typeOfAsset}
              role={role}
              // setRefetch={setRefetch}
              hideActions={false}
              id={clickedDateId}
              assetId={id}
            />
          </div>
        )}
      </Container>
    </>
  );
}
