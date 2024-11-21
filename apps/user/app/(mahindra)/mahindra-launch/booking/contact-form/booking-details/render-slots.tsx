"use client";
import React, { useState, useEffect } from "react";
import styles from "./page_styles.module.scss";
import { MdOutlinePhone } from "react-icons/md";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import AvailableCars from "../SelectSlot/AvailableCars";
import { useRouter } from "next/navigation";
import { useAppContext } from "provider/StoreProvider";
import SelectTime from "../SelectTime/SelectTime";
import TopCornerButton from "../../../Home/AnimatedButton/TopCornerButton";

const TotalSteps = 2;

const RenderSlots = ({ bookingData, setModifyBooking }: { bookingData: any, setModifyBooking: (value: boolean) => void }) => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSecretary, setIsSecretary] = useState(false);
  const [totalSteps, setTotalSteps] = useState(2);

  const handleNext = (key: string, data = null) => {
    // if (data) {
    //   setBookingData({ [key]: data });
    //   localStorage.setItem(key, JSON.stringify(data));
    // }
    setCurrentStep((prevStep) => prevStep + 1);
  };
  
  const handlePrev = () => {
    if (currentStep === 1) {
      setModifyBooking(false);
    }
    setCurrentStep((prevStep) => prevStep - 1);
  };
  const { campaignCode } = useAppContext();

  useEffect(() => {
    console.log("campaignCode contact form", campaignCode);
    // check if
    if (campaignCode === "" || campaignCode === null) {
      router.push("/mahindra-launch");
    }
  }, [campaignCode]);

  const renderSteps = () => {
    switch (currentStep) {
      case 1:
        return <AvailableCars onNext={handleNext} onPrev={handlePrev} />;
      case 2:
        return <SelectTime onNext={handleNext} onPrev={handlePrev} onSubmit={handleSubmit}/>;
    }
  };

    const handleSubmit = async (isMultiDay: boolean, slotType: string, scheduledFrom: string, scheduledTo: string) => {
        const bookingDataToSend = {
            bookingNumber: bookingData.bookingNumber,
            experienceAndQuantity: bookingData.products.map((product: any) => ({
                productId: product.productId,
                quantity: product.quantity
            })),
            isMultiDay: isMultiDay,
            slotType: slotType,
            scheduledFrom: scheduledFrom,
            scheduledTo: scheduledTo
        };

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/order/product-experience-booking/reschedule`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(bookingDataToSend)
            });

            if (!response.ok) {
                throw new Error('Failed to reschedule booking');
            }
            router.push(`/mahindra-launch/booking/contact-form/booking-rescheduled?bookingNo=${bookingData.bookingNumber}`);
            const result = await response.json();
            console.log('Booking rescheduled successfully:', result);
        } catch (error) {
            console.error('Error rescheduling booking:', error);
    }
  };

  return (
    <div className={styles.mainDiv}>
      {currentStep && (
        <div className={styles.contactUsSection}>
          <a href="tel:+9118002664002" className={styles.phoneNo}>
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
              BACK TO HOME <IoIosArrowForward />
            </div>
          </div>

          <div className={styles.form}>{renderSteps()}</div>
        </div>
      </div>
    </div>
  );
};

export default RenderSlots;
