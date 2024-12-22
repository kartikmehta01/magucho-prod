import { useState } from 'react';
import { Container, Row, Col, Button } from '@/React-Bootstrap';
import { InventoryItem } from '../../types';
import moment from 'moment';
import { TableFilterStoreType } from '@/types';

interface CalendarViewProps {
  inventoryData?: InventoryItem[];
  isLoading: boolean;
  filterValue: TableFilterStoreType;
  onFilterChange: (name: keyof InventoryItem, val: string) => void;
}

export default function CalendarView({ 
  inventoryData, 
  isLoading
}: CalendarViewProps) {
  const [viewType, setViewType] = useState<'daily' | 'monthly'>('daily');
  const [currentDate, setCurrentDate] = useState(moment());

  const handlePrevious = () => {
    setCurrentDate(prev => 
      viewType === 'daily' ? prev.clone().subtract(1, 'day') : prev.clone().subtract(1, 'month')
    );
  };

  const handleNext = () => {
    setCurrentDate(prev => 
      viewType === 'daily' ? prev.clone().add(1, 'day') : prev.clone().add(1, 'month')
    );
  };

  const handleDayClick = (day: number) => {
    setCurrentDate(prev => prev.clone().date(day));
    setViewType('daily');
  };

  const renderDailyView = () => {
    if (!inventoryData) return null;

    const hours = Array.from({ length: 16 }, (_, i) => i + 6);
    
    return (
      <div className="calendar-daily-view">
        {inventoryData.map(item => (
          <div key={item.id} className="inventory-row">
            <div className="identifier-info">
              <div className="identifier">{item.identifier}</div>
              <div className="vendor-info">
                {item.vendorName} ({item.vendorEmail})
              </div>
            </div>
            <div className="timeline-container">
              <div className="timeline-slots">
                {hours.map((hour, index) => {
                  const isBooked = item.bookings?.some(booking => {
                    const startMoment = moment(booking.startDate);
                    const endMoment = moment(booking.endDate);
                    const localStartHour = startMoment.local().hour();
                    const localEndHour = endMoment.local().hour();

                    return moment(booking.startDate).isSame(currentDate, 'day') && 
                           hour >= localStartHour && hour < localEndHour;
                  });

                  return (
                    <div 
                      key={hour}
                      className={`timeline-slot ${isBooked ? 'booked' : ''} ${index % 2 === 0 ? 'even' : 'odd'}`}
                      title={`${hour}:00 - ${hour + 1}:00`}
                    >
                      <span className="hour-label">{hour}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderMonthlyView = () => {
    if (!inventoryData) return null;

    const daysInMonth = currentDate.daysInMonth();
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    
    return (
      <div className="calendar-daily-view">
        {inventoryData.map(item => (
          <div key={item.id} className="inventory-row">
            <div className="identifier-info">
              <div className="identifier">{item.identifier}</div>
              <div className="vendor-info">
                {item.vendorName} ({item.vendorEmail})
              </div>
            </div>
            <div className="timeline-container">
              <div className="timeline-slots">
                {days.map((day, index) => {
                  const dayBookings = item.bookings?.filter(booking => 
                    moment(booking.startDate).date() === day &&
                    moment(booking.startDate).month() === currentDate.month()
                  ) || [];

                  const bookingsCount = dayBookings.length;
                  const bookingTimes = dayBookings.map(booking => 
                    `${moment(booking.startDate).format('HH:mm')} - ${moment(booking.endDate).format('HH:mm')}`
                  ).join('\n');

                  const dayDisplay = day.toString().padStart(2, '0');
                  
                  return (
                    <div 
                      key={day}
                      className={`timeline-slot ${bookingsCount > 0 ? 'booked' : ''} ${index % 2 === 0 ? 'even' : 'odd'}`}
                      title={bookingsCount > 0 ? `${dayDisplay}: ${bookingTimes}` : `${dayDisplay}: No bookings`}
                      onClick={() => handleDayClick(day)}
                      style={{ cursor: 'pointer' }}
                    >
                      <span className="day-number">{dayDisplay}</span>
                      {bookingsCount > 0 && (
                        <span className="booking-count">{bookingsCount}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <Container fluid>
      <Row className="mb-3">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <div className="btn-group btn-group-sm">
              <Button
                className="modal-btn"
                style={{ marginRight: '0px' }}
                variant={viewType === 'daily' ? 'primary' : 'outline-primary'}
                onClick={() => setViewType('daily')}
              >
                Daily
              </Button>
              <Button
                className="modal-btn"
                variant={viewType === 'monthly' ? 'primary' : 'outline-primary'}
                onClick={() => setViewType('monthly')}
              >
                Monthly
              </Button>
            </div>
            <div className="d-flex align-items-center">
              <Button variant="link" onClick={handlePrevious}>
                &lt; Previous
              </Button>
              <span className="mx-3">
                {viewType === 'daily' 
                  ? currentDate.format('MMMM D, YYYY')
                  : currentDate.format('MMMM YYYY')
                }
              </span>
              <Button variant="link" onClick={handleNext}>
                Next &gt;
              </Button>
            </div>
          </div>
        </Col>
      </Row>
      {isLoading ? (
        <div className="text-center">Loading calendar view...</div>
      ) : (
        viewType === 'daily' ? renderDailyView() : renderMonthlyView()
      )}
    </Container>
  );
} 