"use client";
import React from "react";
import styles from "./conformBooking.module.scss";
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
  const bookingNo = searchParams?.get("bookingNo");

  // const formatDate = (dateString: string) => {
  //   return moment(new Date(dateString)).format("DD MMM YYYY, hh:mm A");
  // };

  return (
    <div className={styles.mainDiv}>
      <img src={successIcon.src} alt="success" className={styles.successIcon} />
      <h1 className={styles.mainHeading}>
        Your waitlist request has been confirmed!
      </h1>
      <p className={styles.subHeading}>
      Thank you for your interest!
      <br /> <br />
      Please note we don't guarantee serviceability in the requested pincode. <br /> We will notify you if this experience becomes available in your area.
      </p>
      <div
        className={styles.goBackButton}
        onClick={() => router.push("/mahindra-wonder-on-wheels")}
      >
        <h1>
          BACK TO HOME <IoIosArrowForward />
        </h1>
      </div>
    </div>
  );
};

export default ConformBooking;
