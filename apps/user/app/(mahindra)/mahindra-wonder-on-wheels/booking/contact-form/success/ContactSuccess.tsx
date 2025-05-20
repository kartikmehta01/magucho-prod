"use client";
import React, { useEffect, useState } from "react";
import styles from "./contactSuccess.module.scss";
import successIcon from "../../../../../../assets/success.png";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import CustomButton from "../../../Home/AnimatedButton/Button";
import { toast, ToastContainer } from "react-toastify";

const ContactSuccess: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const bookingNo = searchParams?.get("bookingNo") || '';
  const generatedLink = localStorage.getItem("generatedLink") || '';
  const state = searchParams?.get("state") || '';
  const name = searchParams?.get("name") || '';
  useEffect(() => {
    if (state !== "101") {
      toast("Booking link copied to clipboard", {
        type: "success",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        rtl: false,
        pauseOnFocusLoss: false,
        draggable: true,
        pauseOnHover: true,
        position: "top-right",
        theme: "dark",
      });
    }
    else if(state === "101"){
      toast(`Booking link shared with ${name ? name.charAt(0).toUpperCase() + name.slice(1).toLowerCase() : "office"} over WhatsApp `, {
        type: "success",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        rtl: false,
        pauseOnFocusLoss: false,
        draggable: true,
        pauseOnHover: true,
        position: "top-right",
        theme: "dark",
      });
    }
  }, [state, name]);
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
      {state === "101" && (
        <div className={styles.copyButton}>
          <ToastContainer />
        </div>
      )}
      {state !== "101" && (
      <div
        className={styles.shareButton}
        onClick={() => {
          navigator.share({ url: generatedLink! });
        }}
        >
          <CustomButton text="Share Link" forwardArrow={false} />
        </div>
      )}

      {state !== "101" && (
        <div
        className={styles.copyButton}
        onClick={() => {
          navigator.clipboard.writeText(generatedLink!);
          toast("Booking link copied to clipboard", {
            type: "success",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            rtl: false,
            pauseOnFocusLoss: false,
            draggable: true,
            pauseOnHover: true,
            position: "top-right",
            theme: "dark",
          });
        }}
        >
          <ToastContainer />
          <CustomButton text="Copy Link" forwardArrow={false} />
        </div>
      )}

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
