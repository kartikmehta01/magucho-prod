"use client";
import React, { useState, useEffect } from "react";
import ContactForm from "./contact-form";
import styles from "./page_styles.module.scss";
import { MdOutlinePhone } from "react-icons/md";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import SelectVehical from "./SelectVehicle/select_vehical";
import AvailableCars from "./SelectSlot/AvailableCars"; // Corrected spelling
import SelectLocation from "./SelectLocation/SelectLocation";
import { useRouter } from "next/navigation";
import { useAppContext } from "provider/StoreProvider";
import SecretaryOption from "./secretary-flow/secretary-option";
import SelectTime from "./SelectTime/SelectTime";
import TopCornerButton from "../../Home/AnimatedButton/TopCornerButton";
import Image from "next/image";
import whatsAppIcon from "../../../../../assets/whatsapp-icon.svg";
import Link from "next/link";

const TotalSteps = 6;

const ContactPage = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState<any>(null);
  const [isSecretary, setIsSecretary] = useState(false);
  const [totalSteps, setTotalSteps] = useState(3);

  const handleNext = (key: string, data = null) => {
    if (data) {
      setBookingData({ [key]: data });
      localStorage.setItem(key, JSON.stringify(data));
    }
    setCurrentStep((prevStep) => prevStep + 1);
  };

  const handlePrev = () => {
    setCurrentStep((prevStep) => prevStep - 1); // Use functional update
  };
  const { campaignCode, isSecretaryFlow } = useAppContext();

  useEffect(() => {
    console.log("campaignCode contact form", campaignCode);
    // check if
    if (campaignCode === "" || campaignCode === null) {
      router.push("/mahindra-wonder-on-wheels");
    }
  }, [campaignCode]);

  useEffect(() => {
    // console.log("isSecretaryFlow contact form", isSecretaryFlow);
    if (isSecretaryFlow) {
      setTotalSteps(5);
    }
  }, [isSecretaryFlow]);

  const renderSteps = () => {
    switch (currentStep) {
      case 1:
        return <ContactForm onNext={handleNext} />;
      // case 2:
      //   return (
      //     <SecretaryOption
      //       onNext={handleNext}
      //       onPrev={handlePrev}
      //       isSecretary={isSecretary}
      //       setIsSecretary={setIsSecretary}
      //       totalSteps={totalSteps}
      //       setTotalSteps={setTotalSteps}
      //     />
      //   );
      case 2:
        return <SelectVehical onNext={handleNext} onPrev={handlePrev} />;
      case 3:
        return <SelectLocation onNext={handleNext} onPrev={handlePrev} />;
      case 4:
        return <AvailableCars onNext={handleNext} onPrev={handlePrev} />;
      case 5:
        return <SelectTime onNext={handleNext} onPrev={handlePrev} />;
    }
  };

  // const secretaryRenderSteps = () => {
  //   switch (currentStep) {
  //     case 1:
  //       return <ContactForm onNext={handleNext} />;
  //     case 2:
  //       return <SelectVehical onNext={handleNext} onPrev={handlePrev} />;
  //     case 3:
  //       return <SelectLocation onNext={handleNext} onPrev={handlePrev} />;
  //     case 4:
  //       return <AvailableCars onNext={handleNext} onPrev={handlePrev} />;
  //     case 5:
  //       return <SelectTime onNext={handleNext} onPrev={handlePrev} />;
  //   }
  // };

  return (
    <div className={styles.mainDiv}>
      {currentStep && (
        <div className={styles.contactUsSection}>
          <a href="tel:18002664002" className={styles.phoneNo}>
            <span className={styles.longContactUs}>
              <TopCornerButton
                text="CONTACT US TO BOOK DIRECTLY"
                callIcon={true}
              />
            </span>
            <span className={styles.smallContactUs}>
              <TopCornerButton text="Contact us" callIcon={true} />
            </span>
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
              {Array.from({ length: totalSteps }, (_, index) => (
                <div
                  key={index + 1}
                  className={styles.rectangle}
                  style={{
                    backgroundColor:
                      index + 1 <= currentStep ? "white" : "gray",
                  }}
                ></div>
              ))}
            </div>
            {/* the go back button */}
            {/* <div
              className={styles.goBackButton}
              onClick={() => router.push("/mahindra-wonder-on-wheels")}
            >
              BACK TO HOME <IoIosArrowForward />
            </div> */}
          </div>

          <div className={styles.form}>
            {/* {isSecretaryFlow ? secretaryRenderSteps() : renderSteps()} */}
            {renderSteps()}
          </div>
        </div>
      </div>
      <div className={styles.whatsAppIcon}>
        <Link href="https://wa.me/9987133405" target="_blank">
          <Image
            src={whatsAppIcon}
            alt="WhatsApp Icon"
            width={100}
            height={100}
          />
        </Link>
      </div>
    </div>
  );
};

export default ContactPage;
