import React from "react";
import styles from "./BookingDetails.module.scss";

const bookingData = {
  bookingId: "TD1234BMFC0099",
  vehicles: [
    {
      model: "BE.05",
      quantity: 1,
      imageUrl: "/images/be05.png",
    },
    {
      model: "XUV.e9",
      quantity: 2,
      imageUrl: "/images/xuve9.png",
    },
  ],
  deliveryLocation:
    "Nbs International 10, Stone Building, Opp. Girgaon Chowpatty, Mumbai 400004",
  contactNumbers: ["+91987654321", "+91988453678"],
  bookingSlot: "08 Feb 2024 to 10 Feb 2024",
};

const BookingDetails = () => {
  return (
    <div className={styles.bookingContainer}>
      <h2>Booking Details</h2>
      <div className={styles.bookingCard}>
        <p className={styles.confirmationText}>
          Your test drive booking has been completed successfully
        </p>
        <p>
          <strong>Booking ID:</strong> {bookingData.bookingId}
        </p>
        {bookingData.vehicles.map((vehicle, index) => (
          <div key={index} className={styles.vehicleInfo}>
            <img src={vehicle.imageUrl} alt={vehicle.model} />
            <p>
              <strong>Vehicle:</strong> {vehicle.model} x {vehicle.quantity}
            </p>
          </div>
        ))}
        <p>
          <strong>Delivery Location:</strong> {bookingData.deliveryLocation}
        </p>
        <p>
          <strong>Contact:</strong> {bookingData.contactNumbers.join(", ")}
        </p>
        <p>
          <strong>Booking Slot:</strong> {bookingData.bookingSlot}
        </p>
      </div>
    </div>
  );
};

export default BookingDetails;
