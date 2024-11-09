"use client";
import React, { useState } from "react";
import ContactForm from "./contact-form";
import styles from "./page_styles.module.scss";
import { MdOutlinePhone } from "react-icons/md";
import { IoIosArrowForward } from "react-icons/io";
import SelectVehical from "./select_vehical";
import AvlaibleCars from "./AvlalaibleCars";
import SelectLocation from "./SelectLocation";

const TotalSteps = 4;

const ContactPage = () => {
  const [currentStep, setCurrentStep] = React.useState(3);
  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep < TotalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };
  const renderSteps = () => {
    switch (currentStep) {
      case 1:
        return <ContactForm />;
      case 2:
        return <SelectVehical />;
      case 3:
        return <AvlaibleCars />;
      case 4:
        return <SelectLocation />;
    }
  };
  return (
    <div className={styles.mainDiv}>
      <div className={styles.container}>
        {/* here comes the contact us section */}
        <div className={styles.contactUsSection}>
          <div className={styles.phoneNo}>
            <h1>
              Contact us at +91 987654321 to directly book the test drive{" "}
              <MdOutlinePhone
                style={{ fontSize: "1.5rem", marginLeft: "0.5rem" }}
              />
            </h1>
          </div>
        </div>

        {/* all the forms*/}
        <div
          className={styles.formContainer}
          style={{ maxWidth: "1500px", width: "100%", margin: "0 auto" }}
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
            <div className={styles.goBackButton}>
              <h1>
                BACK TO HOME <IoIosArrowForward />
              </h1>
            </div>
          </div>

          <div className={styles.form}>{renderSteps()}</div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
