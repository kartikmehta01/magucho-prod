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
}: {
  onNext: any;
  onPrev: any;
}) {
  const [slots, setSlots] = useState<
    "multiday" | "morning-slot" | "evening-slot"
  >("evening-slot");
  // UseEffect to set slot type based on selectedSlots
  useEffect(() => {
    const selectedSlots = JSON.parse(
      localStorage.getItem("selectedSlots") || "[]"
    );
    console.log("selectedSlots", selectedSlots);
    if (selectedSlots.length > 0) {
      if (selectedSlots[0].isMultiDay) {
        setSlots("multiday");
        setSelectedHour(8);
        setAmPm("AM");
      } else if (selectedSlots[0].end.split("T")[1] === "07:30:00.000Z") {
        setSlots("morning-slot");
        setSelectedHour(8);
        setAmPm("AM");
      } else {
        setSlots("evening-slot");
        setSelectedHour(12);
        setAmPm("PM");
      }
    }
  }, []);

  const [submitLoading, setSubmitLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const { campaignCode, setCampaignCode } = useAppContext();
  // const [isTermsAndConditionsAccepted, setIsTermsAndConditionsAccepted] = useState(false);
  const router = useRouter();

  const [selectedHour, setSelectedHour] = useState(12);
  const [selectedMinutes, setSelectedMinutes] = useState(0);
  const [amPm, setAmPm] = useState("PM");

  useEffect(() => {
    if (slots === "evening-slot") {
      setSelectedHour(12);
      setAmPm("PM");
    } else {
      setSelectedHour(8);
      setAmPm("AM");
    }
  }, [slots]);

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
    let selectTime = "";
    if (!isSkipped) {
      // Format the time string based on selected hour and minutes
      const minutes = selectedMinutes.toString().padStart(2, "0");// You might want to get this from state if you're tracking minutes
      selectTime = `${selectedHour}:${minutes}:00`;
    }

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

    if (!parsedFormData || !campaignCode || !parsedSlots) {
      setErrorMessage("Missing required data");
      return;
    }

    try {
      setSubmitLoading(true);
      const payload = {
        experienceAndQuantity: parsedSlots.map((slot: any) => ({
          productExperienceId: slot.productExperienceId,
          productId: slot.productId,
          quantity: slot.quantity,
          scheduleId: slot.scheduleId,
          slotId: slot.slotId,
        })),
        isMultiDay: parsedSlots[0].isMultiDay,
        slotType: parsedSlots[0].slotType,
        scheduledFrom: parsedSlots[0].start,
        scheduledTo: parsedSlots[0].end,
        userDetails: {
          firstName: parsedFormData.name,
          email: parsedFormData.email,
          phone: parsedFormData.mobilePrimary,
          pincode: parsedLocation.pincode,
          alternatePhone: parsedFormData.mobileSecondary || undefined,
        },
        deliveryLocation: {
          city: parsedLocation.city,
          country: parsedLocation.country,
          state: parsedLocation.state,
          address: parsedLocation.address,
          pincode: parsedLocation.pincode,
          latitude: parsedLocation.lat,
          longitude: parsedLocation.lng,
          street: parsedLocation.street,
          houseNumber: parsedLocation.houseNumber,
        },
        userFormIdForInterestInProductExperience: "form-id-123", // You might want to generate this dynamically
        campaignCode,
        pickupTime: selectTime,
      };

      const response = await completeBooking(payload);
      console.log("response", response);

      if (response.success) {
        // add booking number to local storage
        localStorage.setItem("bookingNumber", response.bookingNumber || "");
        router.push(
          "/mahindra-launch/booking/contact-form/booking-confirmed?bookingNo=" +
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
          <h1>Select Time</h1>
        </div>

        <div
          className={styles.selectorContainer}
          style={{ backgroundImage: `url(${slot_bg.src})` }}
        >
          <div className={styles.contentTitle}>
          Choose the exact time for the drive
            <p>
            This step is optional. You can confirm the time when the drive manager contacts you.
            </p>
          </div>
          <div className={styles.timeSelectorContainer}>
            <h1>Ride starts at</h1>
            <div style={{ display: "flex", alignItems: "center" }}>
              <div style={{ position: 'relative' }}>
                <select 
                  style={{ 
                    appearance: 'none',
                    paddingRight: '24px'
                  }}
                  value={selectedHour}
                  onChange={(e) => {
                    console.log("e.target.value", e.target.value);
                    const hour = parseInt(e.target.value);
                    console.log("hour", hour);
                    setSelectedHour(hour);
                    setAmPm(hour >= 12 ? "PM" : "AM");
                  }}
                >
                  {slots === "multiday"
                    ? // Multiday: 8 AM to 6 PM
                      Array.from({ length: 11 }, (_, i) => i + 8).map((hour) => (
                        <option key={hour} value={hour}>
                          {hour > 12 
                            ? (hour - 12).toString().padStart(2, "0") 
                            : hour.toString().padStart(2, "0")}
                        </option>
                      ))
                    : slots === "morning-slot"
                      ? // Morning slot: 8 AM to 11 AM
                        Array.from({ length: 4 }, (_, i) => i + 8).map((hour) => (
                          <option key={hour} value={hour}>
                            {hour.toString().padStart(2, "0")}
                          </option>
                        ))
                      : // Evening slot: 12 PM to 5 PM
                        Array.from({ length: 6 }, (_, i) => i + 12).map((hour) => (
                          <option key={hour} value={hour}>
                            {hour === 12 ? "12" : (hour - 12).toString().padStart(2, "0")}
                          </option>
                        ))}
                </select>
                <IoIosArrowDown
                  style={{
                    position: 'absolute',
                    right: '8px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    pointerEvents: 'none'
                  }}
                />
              </div>
              <span className={styles.timeColon}>:</span>
              <div style={{ position: 'relative' }}>
                <select 
                  style={{ 
                    appearance: 'none',
                    paddingRight: '24px'
                  }}
                  value={selectedMinutes}
                  onChange={(e) => setSelectedMinutes(parseInt(e.target.value))}
                >
                  {[0, 15, 30, 45].map((minute) => (
                    <option key={minute} value={minute}>
                      {minute.toString().padStart(2, "0")}
                    </option>
                  ))}
                </select>
                <IoIosArrowDown
                  style={{
                    position: 'absolute',
                    right: '8px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    pointerEvents: 'none'
                  }}
                />
              </div>
              <span className={styles.amPm}>{amPm}</span>
            </div>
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
          <CustomButton text="Submit" onClick={handleSubmit} isLoading={submitLoading}/>
        </div>
      </div>
    </div>
  );
}
