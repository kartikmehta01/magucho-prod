"use client";
import { useEffect, useState } from "react";
import BookingDetails from "./booking-details";
import RenderSlots from "./render-slots";

export default function BookingPage() {
  const [modifyBooking, setModifyBooking] = useState(false);
  const [bookingData, setBookingData] = useState<any>(null);

  useEffect(() => {
    if(modifyBooking) {
      const vehicleData = bookingData.products.map((product: any) => {
        return {
          productId: product.productId,
          name: product.productName,
          quantity: product.quantity,
        }
      })
      localStorage.setItem("selectedVehicles", JSON.stringify(vehicleData));
    }
  }, [modifyBooking]);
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
