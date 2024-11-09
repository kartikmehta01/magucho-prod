import React, { useState } from "react";
import styles from "./AvlaibleCars.module.scss";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

const AvlaibleCars: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedOption, setSelectedOption] = useState<"3hr" | "2day">("3hr");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("");

  return (
    <div className={styles.mainDiv}>
      <div className={styles.container}>
        {/* back button */}
        <div className={styles.backButton}>
          <IoIosArrowBack />
        </div>

        <div className={styles.title}>
          <h1>Select date & time slot</h1>
        </div>

        <div className={styles.buttons}>
          <div
            className={styles.button}
            onClick={() => setSelectedOption("2day")}
            style={{
              backgroundColor:
                selectedOption === "2day" ? "#3e515e" : "#171716",
              cursor: "pointer",
            }}
          >
            2 Day Test Drive
          </div>

          <div
            className={styles.button}
            onClick={() => setSelectedOption("3hr")}
            style={{
              backgroundColor: selectedOption === "3hr" ? "#3e515e" : "#171716",
              cursor: "pointer",
            }}
          >
            3hr Test Drive
          </div>
        </div>

        <div className={styles.avlaibleCarsContainer}>
          <div className={styles.slots}></div>

          <div className={styles.dates}>
            <h1 style={{ fontSize: "20px" }}>
              {selectedDate
                ? selectedDate.toLocaleString("en-US", {
                    month: "long",
                    year: "numeric",
                  })
                : new Date().toLocaleString("en-US", {
                    month: "long",
                    year: "numeric",
                  })}
            </h1>

            <div className={styles.moveButtons}>
              <div
                className={styles.backButton}
                onClick={() => {
                  const newDate = selectedDate
                    ? new Date(selectedDate)
                    : new Date();
                  newDate.setDate(newDate.getDate() - 6);
                  setSelectedDate(newDate);
                }}
              >
                <IoIosArrowBack />
              </div>
              <div
                className={styles.backButton}
                onClick={() => {
                  const newDate = selectedDate
                    ? new Date(selectedDate)
                    : new Date();
                  newDate.setDate(newDate.getDate() + 6);
                  setSelectedDate(newDate);
                }}
              >
                <IoIosArrowForward />
              </div>
            </div>
          </div>

          <div className={styles.daysOfWeek}>
            {[...Array(6)].map((_, index) => {
              const baseDate = selectedDate || new Date();
              const date = new Date(baseDate);
              date.setDate(baseDate.getDate() + index);
              const dayNum = date.getDate();
              const dayName = date.toLocaleString("en-US", {
                weekday: "short",
              });
              const isCurrentDate =
                date.toDateString() === new Date().toDateString();

              return (
                <div
                  key={index}
                  className={styles.day}
                  onClick={() => setSelectedDate(date)}
                  style={{
                    cursor: "pointer",
                    backgroundColor: isCurrentDate ? "transparent" : undefined,
                  }}
                >
                  <div>{dayNum}</div>
                  <div>{dayName}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AvlaibleCars;
