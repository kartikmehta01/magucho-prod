"use client";
import React, { useState } from "react";
import ContactForm from "./contact-form";
import styles from "./page_styles.module.scss";
import { MdOutlinePhone } from "react-icons/md";
import { IoIosArrowForward } from "react-icons/io";
import SelectVehical from "./select_vehical";
import AvailableCars from "./SelectSlot/AvailableCars"; // Corrected spelling
import SelectLocation from "./SelectLocation";
import { useRouter } from "next/navigation";
import ConformBooking from "./BookingConformed/ConformBooking";
import BookingDetails from "./BookingConformed/BookingDetails";
import Link from "next/link";
// import ConformBooking from "./BookingConformed/ConformBooking";

const TotalSteps = 4;

const storedData =
  typeof window !== "undefined" ? localStorage.getItem("campainCode") : null;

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
      case 5:
        return (
          <ConformBooking
            onPrev={handlePrev}
            onNext={handleNext}
            bookingData={bookingData}
          />
        );
      case 6:
        return <BookingDetails />;
      default:
        return null;
    }
  };

  if (storedData === null) {
    if (typeof window !== "undefined") {
      window.location.href = "/mahindra-launch";
    }
    return null;
  }
  return (
    <div className={styles.mainDiv}>
      {currentStep !== 5 && (
        <div className={styles.contactUsSection}>
          <a href="tel:+9118002664002" className={styles.phoneNo}>
            <h1>
              <span className={styles.contactText}>
                Contact us at +91 987654321 to directly book the test drive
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
        {/* here comes the contact us section */}
        {currentStep === 5 ? (
          <ConformBooking
            onPrev={handlePrev}
            onNext={handleNext}
            bookingData={bookingData}
          />
        ) : (
          <>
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
                        backgroundColor:
                          index + 1 <= currentStep ? "red" : "gray",
                      }}
                    ></div>
                  ))}
                </div>
                {/* the go back button */}
                <div
                  className={styles.goBackButton}
                  onClick={() => router.push("/mahindra-launch")}
                >
                  <h1>
                    BACK TO HOME <IoIosArrowForward />
                  </h1>
                </div>
              </div>

              <div className={styles.form}>{renderSteps()}</div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ContactPage;
