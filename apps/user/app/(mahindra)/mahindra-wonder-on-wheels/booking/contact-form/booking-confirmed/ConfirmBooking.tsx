"use client";
import React from "react";
import styles from "./confirmBooking.module.scss";
import successIcon from "../../../../../../assets/success.png";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import CustomButton from "../../../Home/AnimatedButton/Button";

interface BookingProps {
  isRescheduled?: boolean;
}

const ConformBooking: React.FC<BookingProps> = ({isRescheduled=false}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const bookingNo = searchParams.get("bookingNo");

  // const formatDate = (dateString: string) => {
  //   return moment(new Date(dateString)).format("DD MMM YYYY, hh:mm A");
  // };

  return (
    <div className={styles.mainDiv}>
      <img src={successIcon.src} alt="success" className={styles.successIcon} />
      <h1 className={styles.mainHeading}>Thank you!</h1>
      {!isRescheduled ? (
      <p className={styles.subHeading}>
        You will receive notifications on the contact details shared by you.{" "}
        <br />
        Our expert drive manager will also be in touch to coordinate your drive.{" "}
        <br />
          We look forward to hosting you!
        </p>
      ) : (
        <p className={styles.subHeading}>
          Your booking has been rescheduled successfully!
        </p>
      )}
      <div className={styles.buttonContainer}>
        <Link
          href={`/mahindra-wonder-on-wheels/booking/contact-form/booking-details?bookingNo=${bookingNo}`}
          className={styles.viewButton}
        >
          <CustomButton text="View Booking details" />
        </Link>
      </div>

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
