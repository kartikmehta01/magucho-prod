"use client";
import React from "react";
import ConformBooking from "./ConfirmBooking";

const dummyBookingData = {
  scheduledFrom: "2023-09-01T10:00:00Z",
  scheduledTo: "2023-09-01T12:00:00Z",
  userDetails: {
    firstName: "John",
    email: "john.doe@example.com",
    phone: "+1234567890",
  },
  deliveryLocation: {
    address: "123 Main St",
    city: "Anytown",
    state: "Anystate",
  },
  experienceAndQuantity: [
    {
      quantity: 1,
      scheduleId: "schedule-123",
    },
  ],
};
const BookingConformedPage = () => {
  return <ConformBooking bookingData={dummyBookingData} />;
};

export default BookingConformedPage;
