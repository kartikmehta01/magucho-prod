import { IoIosArrowBack } from "react-icons/io";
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

  // Parse selected slots from localStorage
  const selectedSlots = JSON.parse(
    localStorage.getItem("selectedSlots") || "[]"
  );

  // UseEffect to set slot type based on selectedSlots
  useEffect(() => {
    if (selectedSlots.length > 0) {
      if (selectedSlots[0].isMultiDay) {
        setSlots("multiday");
      } else if (selectedSlots[0].end.split("T")[1] === "07:30:00.000Z") {
        setSlots("morning-slot");
      } else {
        setSlots("evening-slot");
      }
    }
  }, [selectedSlots]);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const { campaignCode, setCampaignCode } = useAppContext();
  const router = useRouter();

  const handleSkip = () => {
    handleNext(true);
  };

  const handleSubmit = () => {
    handleNext(false);
  };

  const handleNext = async (isSkipped = false) => {
    let selectTime = "";
    if (!isSkipped) {
      selectTime = slots;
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
          deliveryTime: selectTime,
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
              This step is optional. You can confirm the time when the drive
              manager contacts you.
            </p>
          </div>
          <div className={styles.timeSelectorContainer}>
            <h1>Ride starts at</h1>
            <div
              style={{
                display: "flex",
                gap: "1rem",
                alignItems: "flex-start",
                justifyContent: "flex-start",
                width: "100%",
              }}
            >
              <select
                style={{
                  padding: "0.5rem",
                  borderRadius: "1px",
                  backgroundColor: "black",
                  color: "#ADB8CB",
                  border: "1px solid rgba(140, 155, 169, 1)",
                  height: "50px",
                  overflow: "auto",
                  width: "25%",
                }}
              >
                {slots === "multiday"
                  ? // All hours for multiday
                    Array.from({ length: 24 }, (_, i) => i).map((hour) => (
                      <option key={hour} value={hour}>
                        {hour.toString().padStart(2, "0")}
                      </option>
                    ))
                  : slots === "morning-slot"
                    ? // Morning slot: 10 AM to 1 PM (10-13)
                      Array.from({ length: 4 }, (_, i) => i + 10).map(
                        (hour) => (
                          <option key={hour} value={hour}>
                            {hour.toString().padStart(2, "0")}
                          </option>
                        )
                      )
                    : // Evening slot: 1 PM to 6 PM (13-18)
                      Array.from({ length: 6 }, (_, i) => i + 13).map(
                        (hour) => (
                          <option key={hour} value={hour}>
                            {hour.toString().padStart(2, "0")}
                          </option>
                        )
                      )}
              </select>
              <span style={{ color: "#ADB8CB" }}>:</span>
              <select
                style={{
                  padding: "0.5rem",
                  borderRadius: "1px",
                  backgroundColor: "black",
                  color: "#ADB8CB",
                  border: "1px solid rgba(140, 155, 169, 1)",
                  height: "50px",
                  overflow: "auto",
                  width: "25%",
                }}
              >
                {[0, 15, 30, 45].map((minute) => (
                  <option key={minute} value={minute}>
                    {minute.toString().padStart(2, "0")}
                  </option>
                ))}
              </select>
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

        <div className={styles.buttonContainer}>
          <CustomButton text="Skip" onClick={handleSkip} />
          <CustomButton text="Submit" onClick={handleSubmit} />
        </div>
      </div>
    </div>
  );
}
