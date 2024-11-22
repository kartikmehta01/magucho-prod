"use client";
import { useEffect, useState } from "react";
import BookingDetails from "./booking-details";
import RenderSlots from "./render-slots";

export default function BookingPage() {
  const [modifyBooking, setModifyBooking] = useState(false);
  const [bookingData, setBookingData] = useState<any>(null);
  const [selectedVehicles, setSelectedVehicles] = useState<any>([]);

  return (
    <div>
      {modifyBooking ? (
        <RenderSlots bookingData={bookingData} setModifyBooking={setModifyBooking} />
      ) : (
        <BookingDetails modifyBooking={modifyBooking} setModifyBooking={setModifyBooking} bookingData={bookingData} setBookingData={setBookingData} />
      )}
    </div>
  );
}
