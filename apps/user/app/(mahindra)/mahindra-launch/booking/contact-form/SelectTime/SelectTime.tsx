import { IoIosArrowBack } from "react-icons/io";
import styles from "./SelectTime.module.scss";
import { useState } from "react";
import CustomButton from "../../../Home/AnimatedButton/Button";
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
  return (
    <div className={styles.mainDiv}>
      <div className={styles.container}>
        <div className={styles.backButton} onClick={onPrev}>
          <IoIosArrowBack />
        </div>
        <div className={styles.title}>
          <h1>Select Time</h1>
        </div>

        <div className={styles.selectorContainer}>
          Choose the exact time for the drive
          <div className={styles.timeSelectorContainer}>
            <p>Ride starts at</p>
            <div
              style={{
                display: "flex",
                gap: "1rem",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
              }}
            >
              <select
                style={{
                  padding: "0.5rem",
                  borderRadius: "1px",
                  backgroundColor: "transparent",
                  color: "#ADB8CB",
                  border: "1px solid rgba(140, 155, 169, 1)",
                  height: "40px",
                  overflow: "auto",
                  width: "25%",
                }}
              >
                {slots === "multiday"
                  ? // All hours for multiday
                    Array.from({ length: 24 }, (_, i) => i).map((hour) => (
                      <option
                        key={hour}
                        value={hour}
                        style={{ height: "24px" }}
                      >
                        {hour.toString().padStart(2, "0")}
                      </option>
                    ))
                  : slots === "morning-slot"
                    ? // Morning slot: 10 AM to 1 PM (10-13)
                      Array.from({ length: 4 }, (_, i) => i + 10).map(
                        (hour) => (
                          <option
                            key={hour}
                            value={hour}
                            style={{ height: "24px" }}
                          >
                            {hour.toString().padStart(2, "0")}
                          </option>
                        )
                      )
                    : // Evening slot: 1 PM to 6 PM (13-18)
                      Array.from({ length: 6 }, (_, i) => i + 13).map(
                        (hour) => (
                          <option
                            key={hour}
                            value={hour}
                            style={{ height: "24px" }}
                          >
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
                  backgroundColor: "transparent",
                  color: "#ADB8CB",
                  border: "1px solid rgba(140, 155, 169, 1)",
                  height: "40px",
                  overflow: "auto",
                  width: "25%",
                }}
              >
                {Array.from({ length: 60 }, (_, i) => (
                  <option key={i} value={i} style={{ height: "24px" }}>
                    {i.toString().padStart(2, "0")}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <CustomButton text="Next" onClick={() => onNext()} />
      </div>
    </div>
  );
}
