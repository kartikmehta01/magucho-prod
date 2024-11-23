'use client';

import { Button, Tab } from 'react-bootstrap';
import { ROLES } from '../authentication/types';
import BookingTable from '../Booking/BookingsTable';
import AssignBookingToMentor from './components/AssignBookingToMentor';
import { useState } from 'react';

export default function MentorBookings({
    mentorId,
}: {
    mentorId: string;
}) {
    const [showAssignBooking, setShowAssignBooking] = useState(false);

    const handleShowAssignBooking = () => {
        setShowAssignBooking(true);
    };

    return (
        <>
            <Tab.Container>
                <div className="header-container">
                    <h1 className="page-header">Mentor Bookings</h1>
                </div>
                <Tab.Content>
                    <div className="d-flex justify-content-end mb-3">
                        <Button
                            variant="primary"
                            type="button"
                            className="me-2 modal-btn"
                            onClick={handleShowAssignBooking}
                        >Assign a Booking</Button>
                    </div>
                    <BookingTable
                        role={ROLES.mentor}
                        assetId={mentorId}
                        removeHeaderKey={['assetName', 'assetType', 'assetImage']}
                    />
                </Tab.Content>
            </Tab.Container>

            <AssignBookingToMentor
                show={showAssignBooking}
                onHide={() => setShowAssignBooking(false)}
            />
        </>
    );
}
