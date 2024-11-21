import { IoIosArrowBack } from "react-icons/io";
import styles from "./SelectTime.module.scss";
import { useState, useEffect } from "react";
import CustomButton from "../../../Home/AnimatedButton/Button";
import slot_bg from "../../../../../../assets/slots_bg.png";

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
  console.log(selectedSlots[0].isMultiDay);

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
    console.log(slots);
  }, [selectedSlots]);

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
        </div>

        <div className={styles.buttonContainer}>
          <CustomButton text="Skip" onClick={() => console.log("skip")} />
          <CustomButton text="Submit" onClick={() => console.log("next")} />
        </div>
      </div>
    </div>
  );
}
