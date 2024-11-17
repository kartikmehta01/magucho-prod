"use client";
import React, { useState, useEffect } from "react";
import ContactForm from "./contact-form";
import styles from "./page_styles.module.scss";
import { MdOutlinePhone } from "react-icons/md";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import SelectVehical from "./select_vehical";
import AvailableCars from "./SelectSlot/AvailableCars"; // Corrected spelling
import SelectLocation from "./SelectLocation";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAppContext } from "provider/StoreProvider";
// import ConformBooking from "./BookingConformed/ConformBooking";

const TotalSteps = 4;

const ContactPage = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState<any>(null);

  const handleNext = (data = null) => {
    if (data) {
      setBookingData(data);
    }
    setCurrentStep((prevStep) => prevStep + 1);
  };

  const handlePrev = () => {
    setCurrentStep((prevStep) => prevStep - 1); // Use functional update
  };
  const { campaignCode } = useAppContext();

  useEffect(() => {
    console.log("campaignCode contact form", campaignCode);
    if (campaignCode === "" || campaignCode === null) {
      router.push("/mahindra-launch");
    }
  }, [campaignCode]);

  const renderSteps = () => {
    switch (currentStep) {
      case 1:
        return <ContactForm onNext={handleNext} />;
      case 2:
        return <SelectVehical onNext={handleNext} onPrev={handlePrev} />;
      case 3:
        return <AvailableCars onNext={handleNext} onPrev={handlePrev} />; // Corrected spelling
      case 4:
        return <SelectLocation onNext={handleNext} onPrev={handlePrev} />;
      default:
        return null;
    }
  };
  return (
    <div className={styles.mainDiv}>
      {currentStep !== 5 && (
        <div className={styles.contactUsSection}>
          <a href="tel:+9118002664002" className={styles.phoneNo}>
            <h1>
              <span className={styles.contactText}>
                Contact us at 18002664002 if you need assistance while booking
                the drive
              </span>
              <span className={styles.smallContact}>Contact us</span>
              <MdOutlinePhone
                style={{ fontSize: "1.5rem", marginLeft: "0.5rem" }}
              />
            </h1>
          </a>
        </div>
      )}
      <div className={styles.container}>
        {/* all the forms*/}
        <div
          className={styles.formContainer}
          style={{ maxWidth: "1200px", width: "100%", margin: "0 auto" }}
        >
          {/* the rectangles and go back button */}
          <div className={styles.rectangleAndGoBackButton}>
            {/* the rectangles */}
            <div className={styles.rectangleContainer}>
              {Array.from({ length: TotalSteps }, (_, index) => (
                <div
                  key={index + 1}
                  className={styles.rectangle}
                  style={{
                    backgroundColor: index + 1 <= currentStep ? "red" : "gray",
                  }}
                ></div>
              ))}
            </div>
            {/* the go back button */}
            <div
              className={styles.goBackButton}
              onClick={() => router.push("/mahindra-launch")}
            >
              BACK TO HOME
              <IoIosArrowForward />
            </div>

            <div
              className={styles.backButton}
              onClick={() => router.push("/mahindra-launch")}
            >
              <IoIosArrowBack />
            </div>
          </div>

          <div className={styles.form}>{renderSteps()}</div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
