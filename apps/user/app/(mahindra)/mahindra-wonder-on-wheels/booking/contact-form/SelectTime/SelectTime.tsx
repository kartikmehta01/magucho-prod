import { IoIosArrowBack, IoIosArrowDown } from "react-icons/io";
import styles from "./SelectTime.module.scss";
import { useState, useEffect } from "react";
import CustomButton from "../../../Home/AnimatedButton/Button";
import slot_bg from "../../../../../../assets/slots_bg.png";
import { useAppContext } from "provider/StoreProvider";
import { completeBooking } from "../../../service";
import { useRouter } from "next/navigation";

export default function SelectTime({
  onNext,
  onPrev,
  onSubmit,
}: {
  onNext: any;
  onPrev: any;
  onSubmit?: (
    isMultiDay: boolean,
    slotType: string,
    scheduledFrom: string[],
    scheduledTo: string[],
    pickupTime: string[]
  ) => Promise<boolean>;
}) {
  const [timeSlot, setTimeSlot] = useState<
    {
      type: "multiday" | "morning-slot" | "evening-slot";
      hour: number;
      minutes: number;
      amPm: "AM" | "PM";
      vehicleName: string;
    }[]
  >([]);
  // UseEffect to set slot type based on selectedSlots
  useEffect(() => {
    const selectedSlots = JSON.parse(
      localStorage.getItem("selectedSlots") || "[]"
    );
    console.log("selectedSlots", selectedSlots);
    selectedSlots.forEach((slot: any) => {
      console.log("slot", slot);
      if (slot.isMultiDay) {
        setTimeSlot((prev) => [
          ...prev,
          {
            type: "multiday",
            hour: 8,
            minutes: 0,
            amPm: "AM",
            vehicleName: slot.productName,
          },
        ]);
      } else if (slot.end.split("T")[1] === "07:30:00.000Z") {
        setTimeSlot((prev) => [
          ...prev,
          {
            type: "morning-slot",
            hour: 8,
            minutes: 0,
            amPm: "AM",
            vehicleName: slot.productName,
          },
        ]);
      } else {
        setTimeSlot((prev) => [
          ...prev,
          {
            type: "evening-slot",
            hour: 14,
            minutes: 0,
            amPm: "PM",
            vehicleName: slot.productName,
          },
        ]);
      }
    });
  }, []);

  useEffect(() => {
    console.log("timeSlot", timeSlot);
  }, [timeSlot]);

  const [submitLoading, setSubmitLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const { campaignCode, setCampaignCode } = useAppContext();
  // const [isTermsAndConditionsAccepted, setIsTermsAndConditionsAccepted] = useState(false);
  const router = useRouter();

  // useEffect(() => {
  //   if (slots === "evening-slot") {
  //     setSelectedHour(14);
  //     setAmPm("PM");
  //   } else {
  //     setSelectedHour(8);
  //     setAmPm("AM");
  //   }
  // }, [slots]);

  const handleSkip = () => {
    handleNext(true);
    // if (isTermsAndConditionsAccepted) {
    // } else {
    //   setErrorMessage("Please accept the terms and conditions");
    // }
  };

  const handleSubmit = () => {
    handleNext(false);
    // if (isTermsAndConditionsAccepted) {
    // } else {
    //   setErrorMessage("Please accept the terms and conditions");
    // }
  };

  const handleNext = async (isSkipped = false) => {
    // Get form data from localStorage
    const formData = localStorage.getItem("contactData");
    const parsedFormData = formData ? JSON.parse(formData) : null;
    const selectedLocation = localStorage.getItem("locationData");
    const parsedLocation = selectedLocation
      ? JSON.parse(selectedLocation)
      : null;

    // Get selected slots from localStorage (assuming it's stored there)
    const selectedSlotsData = localStorage.getItem("selectedSlots");
    const parsedSlots = selectedSlotsData
      ? JSON.parse(selectedSlotsData)
      : null;

    let selectTime = null;
    if (onSubmit) {
      setSubmitLoading(true);
      if (!isSkipped) {
        const hour = timeSlot[0].hour.toString().padStart(2, "0");
        const minutes = timeSlot[0].minutes.toString().padStart(2, "0");
        selectTime = `${hour}:${minutes}:00`;
      }
      const startTime: string[] = parsedSlots.map((slot: { start: string }) => slot.start);
      const endTime: string[] = parsedSlots.map((slot: { end: string }) => slot.end);
      const pickupTime: string[] = timeSlot.map((slot: { hour: number; minutes: number }) => {
        const hour = slot.hour.toString().padStart(2, "0");
        const minutes = slot.minutes.toString().padStart(2, "0");
        return `${hour}:${minutes}:00`;
      });
      const response = await onSubmit(
        parsedSlots[0].isMultiDay,
        parsedSlots[0].slotType,
        startTime,
        endTime,
        pickupTime
      );
      if (response) {
        setSubmitLoading(false);
      }
      return;
    }

    if (!parsedFormData || !campaignCode || !parsedSlots) {
      setErrorMessage("Missing required data");
      return;
    }

    if (!isSkipped) {
      const hour = timeSlot[0].hour.toString().padStart(2, "0");
      const minutes = timeSlot[0].minutes.toString().padStart(2, "0");
      selectTime = `${hour}:${minutes}:00`;
    }

    try {
      setSubmitLoading(true);
      const payload = {
        experienceAndQuantity: parsedSlots.map((slot: any, index: number) => ({
          productId: slot.productId,
          quantity: slot.quantity > 0 ? 1 : 0,
          scheduleId: slot.scheduleId,
          slotId: slot.slotId,
          scheduledFrom: slot.start,
          scheduledTo: slot.end,
          pickupTime: timeSlot[index].hour + ":" + timeSlot[index].minutes + ":" + "00",
        })),
        isMultiDay: parsedSlots[0].isMultiDay,
        slotType: parsedSlots[0].slotType,
        userDetails: {
          guestName: parsedFormData.guestName,
          guestEmail: parsedFormData.guestEmail,
          guestMobile: parsedFormData.guestMobile,
          // pincode: parsedLocation.pincode,
          reserverName: parsedFormData.reserverName,
          reserverEmail: parsedFormData.reserverEmail,
          reserverPhone: parsedFormData.reserverMobile,
        },
        deliveryLocation: {
          city: parsedLocation.city,
          country: parsedLocation.country,
          state: parsedLocation.state,
          address: parsedLocation.address,
          pincode: parsedLocation.pincode,
          latitude: parsedLocation.latitude,
          longitude: parsedLocation.longitude,
          street: parsedLocation.street,
          houseNumber: parsedLocation.houseNumber,
        },
        userFormIdForInterestInProductExperience: "form-id-123", // You might want to generate this dynamically
        campaignCode,
      };

      const response = await completeBooking(payload);
      console.log("response", response);

      if (response.success) {
        // add booking number to local storage
        localStorage.setItem("bookingNumber", response.bookingNumber || "");
        router.push(
          "/mahindra-wonder-on-wheels/booking/contact-form/booking-confirmed?bookingNo=" +
            response.bookingNumber
        );
      } else {
        setErrorMessage(response.message);
      }
    } catch (error) {
      console.error("Error completing booking:", error);
      setErrorMessage("An error occurred while completing the booking");
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <div className={styles.mainDiv}>
      <div className={styles.container}>
        <div className={styles.backButton} onClick={onPrev}>
          <IoIosArrowBack />
        </div>
        <div className={styles.title}>
          <h1>Select pickup time</h1>
        </div>

        <div
          className={styles.selectorContainer}
          style={{ backgroundImage: `url(${slot_bg.src})` }}
        >
          <div className={styles.contentTitle}>
            Please choose pickup time for the drive. An expert will accompany
            the eSUV.
          </div>
          <div className={styles.timeSlotsContainer}>
            {timeSlot.map((slot, index) => (
              <div className={styles.timeSelectorContainer} key={index}>
              <h1>Ride starts for {slot.vehicleName} at</h1>
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginBottom: "10px",
                }}
              >
                <div style={{ position: "relative" }}>
                  <select
                    style={{
                      appearance: "none",
                      paddingRight: "24px",
                    }}
                    value={timeSlot[index].hour}
                    onChange={(e) => {
                      const hour = parseInt(e.target.value);
                      var newTimeSlot = timeSlot;
                      setTimeSlot((prev) => {
                        const updatedSlots = [...prev];
                        updatedSlots[index] = {
                          ...updatedSlots[index],
                          hour: hour,
                          amPm: hour >= 12 ? "PM" : "AM",
                        };
                        return updatedSlots;
                      });
                    }}
                  >
                    {slot.type === "multiday"
                      ? // Multiday: 8 AM to 5 PM
                        Array.from({ length: 10 }, (_, i) => i + 8).map(
                          (hour) => (
                            <option key={hour} value={hour}>
                              {hour > 12
                                ? (hour - 12).toString().padStart(2, "0")
                                : hour.toString().padStart(2, "0")}
                            </option>
                          )
                        )
                      : slot.type === "morning-slot"
                        ? // Morning slot: 8 AM to 11 AM
                          Array.from({ length: 4 }, (_, i) => i + 8).map(
                            (hour) => (
                              <option key={hour} value={hour}>
                                {hour.toString().padStart(2, "0")}
                              </option>
                            )
                          )
                        : // Evening slot: 12 PM to 5 PM
                          Array.from({ length: 4 }, (_, i) => i + 14).map(
                            (hour) => (
                              <option key={hour} value={hour}>
                                {hour === 12
                                  ? "12"
                                  : (hour - 12).toString().padStart(2, "0")}
                              </option>
                            )
                          )}
                  </select>
                  <IoIosArrowDown
                    style={{
                      position: "absolute",
                      right: "8px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      pointerEvents: "none",
                    }}
                  />
                </div>
                <span className={styles.timeColon}>:</span>
                <div style={{ position: "relative" }}>
                  <select
                    style={{
                      appearance: "none",
                      paddingRight: "24px",
                    }}
                    value={slot.minutes}
                    onChange={(e) => {
                      const minutes = parseInt(e.target.value);
                      setTimeSlot((prev) => {
                        const updatedSlots = [...prev];
                        updatedSlots[index] = {
                          ...updatedSlots[index],
                          minutes: minutes,
                        };
                        return updatedSlots;
                      });

                    }}
                  >
                    {[0, 15, 30, 45].map((minute) => (
                      <option key={minute} value={minute}>
                        {minute.toString().padStart(2, "0")}
                      </option>
                    ))}
                  </select>
                  <IoIosArrowDown
                    style={{
                      position: "absolute",
                      right: "8px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      pointerEvents: "none",
                    }}
                  />
                </div>
                <span className={styles.amPm}>{slot.amPm}</span>
              </div>
            </div>
            ))}
          </div>
          {
            // other error message
            errorMessage !== "" && (
              <div className={styles.error}>{errorMessage}</div>
            )
          }
          {errorMessage === "" && <div style={{ height: "1rem" }}></div>}
        </div>
        {/* <div className={styles.termsAndConditions} style={{display: 'flex', alignItems: 'center', gap: '8px', margin: '20px 0'}}>
          <label style={{display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer'}}>
            <input 
              type="checkbox" 
              checked={isTermsAndConditionsAccepted}
              onChange={(e) => setIsTermsAndConditionsAccepted(e.target.checked)}
              style={{
                width: '20px',
                height: '20px',
                cursor: 'pointer',
                border: '2px solid rgba(140, 155, 169, 1)',
                borderRadius: '2px',
                backgroundColor: 'transparent',
                appearance: 'none',
                position: 'relative',
                display: 'inline-block',
                outline: 'none'
              }}
              className={styles.checkbox}
            />
            <span style={{
              color: '#ADB8CB',
              fontSize: '14px',
              fontWeight: '400',
              lineHeight: '20px'
            }}>
              I accept <a href="mahindra-launch/terms-and-conditions" style={{color: '#fff', textDecoration: 'none'}}>Terms of the service</a> & <a href="mahindra-launch/privacy-policy" style={{color: '#fff', textDecoration: 'none'}}>Privacy policy</a>
            </span>
          </label>
        </div> */}
        <div className={styles.buttonContainer}>
          {/* <CustomButton text="Skip" onClick={handleSkip} isLoading={submitLoading} forwardArrow={false}/> */}
          <CustomButton
            text="Confirm Booking"
            onClick={handleSubmit}
            isLoading={submitLoading}
          />
        </div>
      </div>
    </div>
  );
}
