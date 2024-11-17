"use client";
import React, { useEffect, useState } from "react";
import styles from "./BookingDetails.module.scss";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import router, { useRouter } from "next/navigation";
import be05 from "../../../../../../assets/bottomImage1.png";
import xuve9 from "../../../../../../assets/bottomImage2.png";
import { useSearchParams } from "next/navigation";

// const bookingData = {
//   bookingId: "TD1234BMFC0099",
//   vehicles: [
//     {
//       model: "BE.05",
//       quantity: 1,
//       imageUrl: be05,
//     },
//     {
//       model: "XUV.e9",
//       quantity: 2,
//       imageUrl: xuve9,
//     },
//   ],
//   deliveryLocation:
//     "Nbs International 10, Stone Building, Opp. Girgaon Chowpatty, Mumbai 400004",
//   contactNumbers: ["+91987654321", "+91988453678"],
//   bookingSlot: "08 Feb 2024 to 10 Feb 2024",
// };

const BookingDetails = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [bookingData, setBookingData] = useState<any>(null);
  const bookingNo = searchParams.get("bookingNo");

  useEffect(() => {
    const fetchBookingData = async () => {
      if (bookingNo) {
        try {
          const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/order/product-experience-booking/${bookingNo}`
          );

          if (!response.ok) {
            throw new Error("Failed to fetch booking data");
          }

          const data = await response.json();
          setBookingData(data.data);
        } catch (error) {
        }
      }
    };
    fetchBookingData();
  }, [bookingNo]);

  return (
    <div className={styles.mainDiv}>
      <div
        style={{ maxWidth: "1200px", width: "100%" }}
        className={styles.container}
      >
        {/* the title and the go back home button */}
        <div className={styles.titleAndGoBackButton}>
          <h1 className={styles.title}>Booking Details</h1>
          <div
            className={styles.goBackButton}
            onClick={() => router.push("/mahindra-launch")}
          >
            <h1>
              <IoIosArrowBack /> BACK TO HOME
            </h1>
          </div>
        </div>

        {/* here comes the display data */}
        <div className={styles.displayDataBox}>
          <h1 className={styles.bookingConfirmed}>Booking Confirmed</h1>
          <h1 className={styles.bookingConfirmedText}>
            Your test drive booking has been completed successfully
          </h1>
          <p className={styles.contactDetails}>
            Our drive manager will be contacting you at{" "}
            {`+91-${bookingData?.contactNumbers[0]}`}{" "}
            {bookingData?.contactNumbers[1]
              ? ` / +91-${bookingData?.contactNumbers[1]}`
              : ""}{" "}
            at the time of delivery.
          </p>

          <div className={styles.bookingDetails}>
            <p className={styles.bookingDetailsTitle}>Booking ID</p>
            <h1>{bookingNo}</h1>
          </div>
          {bookingData?.products && (
            <div className={styles.vehiclesContainer}>
              {bookingData?.products.map((product: any, index: number) => (
                <div className={styles.vehicle} key={index}>
                  <img
                    src={product.productImage}
                    alt={product.productName}
                    className={styles.vehicleImage}
                  />
                  <div className={styles.vehicleDetails}>
                    <p className={styles.label}>Vehicle</p>
                    <p className={styles.vehicleModel}>
                      {product.productName} x {product.quantity}
                    </p>
                  </div>
                </div>
              ))}

              <div className={styles.deliveryDetails}>
                <div className={styles.deliveryLocation}>
                  <p className={styles.label}>Delivery Location</p>
                  <p className={styles.deliveryLocationText}>
                    {bookingData?.deliveryAddress}
                  </p>
                </div>
                <div className={styles.deliveryDate}>
                  <p className={styles.label}>Delivery Date</p>
                  <p className={styles.deliveryLocationText}>
                    {bookingData?.deliveryDate}
                  </p>
                </div>
              </div>

              {/* <div className={styles.buttonContainer}>
              <div className={styles.button1}>Download Booking Slip</div>
            </div> */}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingDetails;
