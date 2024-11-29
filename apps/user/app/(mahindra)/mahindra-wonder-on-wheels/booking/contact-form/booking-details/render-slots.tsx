"use client";
import React, { useState, useEffect } from "react";
import styles from "./page_styles.module.scss";
import { MdOutlinePhone } from "react-icons/md";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import AvailableCars from "../SelectSlot/AvailableCars";
import { useRouter } from "next/navigation";
import { useAppContext } from "provider/StoreProvider";
import SelectTime from "../SelectTime/SelectTime";
import SelectVehical from "../SelectVehicle/select_vehical";
import TopCornerButton from "../../../Home/AnimatedButton/TopCornerButton";
import SelectLocation from "../SelectLocation/SelectLocation";

const RenderSlots = ({
  bookingData,
  setModifyBooking,
}: {
  bookingData: any;
  setModifyBooking: (value: boolean) => void;
}) => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSecretary, setIsSecretary] = useState(false);
  const [totalSteps, setTotalSteps] = useState(4);

  const handleNext = (key: string, data = null) => {
    if (data) {
      // setBookingData({ [key]: data });
      localStorage.setItem(key, JSON.stringify(data));
    }
    setCurrentStep((prevStep) => prevStep + 1);
  };

  const handlePrev = () => {
    if (currentStep === 1) {
      setModifyBooking(false);
    }
    setCurrentStep((prevStep) => prevStep - 1);
  };

  const renderSteps = () => {
    switch (currentStep) {
      case 1:
        return <SelectVehical onNext={handleNext} onPrev={handlePrev} preSelectedVehicle={new Set(bookingData.products.map((product: any) => product.productName.toLowerCase().split(" ").join("-")))} />;
      case 2:
        return <SelectLocation onNext={handleNext} onPrev={handlePrev} />;
      case 3:
        return <AvailableCars onNext={handleNext} onPrev={handlePrev} />;
      case 4:
        return (
          <SelectTime
            onNext={handleNext}
            onPrev={handlePrev}
            onSubmit={handleSubmit}
          />
        );
    }
  };

  const handleSubmit = async (
    isMultiDay: boolean,
    slotType: string,
    scheduledFrom: string[],
    scheduledTo: string[],
    pickupTime: string[]
  ): Promise<boolean> => {
    const vehiclesData = localStorage.getItem("vehiclesData");
    const parsedVehiclesData = vehiclesData ? JSON.parse(vehiclesData) : null;
    const locationData = localStorage.getItem("locationData");
    const parsedLocationData = locationData ? JSON.parse(locationData) : null;
    const bookingDataToSend = {
      bookingNumber: bookingData.bookingNumber,
      experienceAndQuantity: parsedVehiclesData.map((product: any,index:number) => ({
        productId: product.id,
        quantity: product.count,
        scheduledFrom:scheduledFrom[index],
        scheduledTo:scheduledTo[index],
        pickupTime:pickupTime[index]
      })),
      isMultiDay: isMultiDay,
      slotType: slotType,

      deliveryLocation: {
        city: parsedLocationData.city,
        country: parsedLocationData.country,
        state: parsedLocationData.state,
        address: parsedLocationData.address,  
        pincode: parsedLocationData.pincode,
        latitude: parsedLocationData.lat,
        longitude: parsedLocationData.lng,
        street: parsedLocationData.street,
        houseNumber: parsedLocationData.houseNumber,
      }
    };

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/order/product-experience-booking/reschedule`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(bookingDataToSend),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to reschedule booking");
      }
      router.push(
        `/mahindra-wonder-on-wheels/booking/contact-form/booking-rescheduled?bookingNo=${bookingData.bookingNumber}`
      );
      const result = await response.json();
      console.log("Booking rescheduled successfully:", result);
      return true;
    } catch (error) {
      console.error("Error rescheduling booking:", error);
      return false;
    }
  };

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
                    backgroundColor: index + 1 <= currentStep ? "white" : "gray",
                  }}
                ></div>
              ))}
            </div>
            {/* the go back button */}
            <div
              className={styles.goBackButton}
              onClick={() => router.push("/mahindra-wonder-on-wheels")}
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
