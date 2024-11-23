"use client";
import React from "react";
import styles from "./contactSuccess.module.scss";
import successIcon from "../../../../../../assets/success.png";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const ContactSuccess: React.FC = () => {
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
      <p className={styles.subHeading}>
        We look forward to hosting you!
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

export default ContactSuccess;
