"use client";
import React from "react";
import styles from "./confirmBooking.module.scss";
import successIcon from "../../../../../../assets/success.png";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

interface BookingProps {
  bookingData: {
    scheduledFrom: string;
    scheduledTo: string;
    userDetails: {
      firstName: string;
      email: string;
      phone: string;
    };
    deliveryLocation: {
      address: string;
      city: string;
      state: string;
    };
    experienceAndQuantity: Array<{
      quantity: number;
      scheduleId: string;
    }>;
  };
}

const ConformBooking: React.FC<BookingProps> = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const bookingNo = searchParams.get("bookingNo");

  // const formatDate = (dateString: string) => {
  //   return moment(new Date(dateString)).format("DD MMM YYYY, hh:mm A");
  // };

  return (
    <div className={styles.mainDiv}>
      <img src={successIcon.src} alt="success" className={styles.successIcon} />
      <h1 className={styles.mainHeading}>
        Your Wonder on Wheels experience has been confirmed!
      </h1>
      {/* <p className={styles.subHeading}>
        Invite friends and family to join in on this unforgettable experience—
        because <br /> the thrill of driving is even better when shared.
      </p> */}
      <div className={styles.buttonContainer}>
        <Link
          href={`/mahindra-launch/booking/contact-form/booking-details?bookingNo=${bookingNo}`}
          className={styles.viewButton}
        >
          VIEW BOOKING DETAILS
          <IoIosArrowForward />
        </Link>
      </div>

      <div
        className={styles.goBackButton}
        onClick={() => router.push("/mahindra-launch")}
      >
        <h1>
          <IoIosArrowBack /> BACK TO HOME
        </h1>
      </div>
    </div>
  );
};

export default ConformBooking;
