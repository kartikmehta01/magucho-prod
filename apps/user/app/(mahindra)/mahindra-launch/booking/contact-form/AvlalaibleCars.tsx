import React, { useState, useEffect } from "react";
import styles from "./AvlaibleCars.module.scss";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import xuv from "../../../../../assets/Xuv_icon2.png";
import be05 from "../../../../../assets/be05_icon2.png";
import availableCarsData from "./AvlaibleCar.json";

const AvlaibleCars = ({ onNext, onPrev }: { onNext: any; onPrev: any }) => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedOption, setSelectedOption] = useState<"3hr" | "2day">("3hr");
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(new Date());
  const [data, setData] = useState<any[]>([]);

  //Data from local storage
  const FormData = localStorage.getItem("FormData");
  const campainCode = localStorage.getItem("campainCode");
  const selectedVehicles = localStorage.getItem("selectedVehicles");
  const parsedFormData = FormData ? JSON.parse(FormData) : null;
  const parsedSelectedVehicles = selectedVehicles
    ? JSON.parse(selectedVehicles)
    : null;
  console.log(parsedFormData);
  console.log(campainCode);
  console.log(parsedSelectedVehicles);

  const productIds = parsedSelectedVehicles.map((vehicle: any) => vehicle.id);
  console.log(productIds);

  useEffect(() => {
    const start = selectedDate || new Date();
    const end = new Date(start);
    end.setDate(start.getDate() + 5);

    console.log("Start date:", start.toISOString());
    console.log("End date:", end.toISOString());

    setStartDate(start);
    setEndDate(end);
  }, [selectedDate]);

  console.log(startDate.toISOString().split("T")[0]);
  console.log(endDate.toISOString().split("T")[0]);
  const fetchAvailableSlots = async () => {
    try {
      const response = await fetch(
        `http://localhost:3002/api/v1/product-experiences/products/available-slots?pincode=560102&campaignCode=${campainCode}&startDate=${startDate.toISOString().split("T")[0]}&endDate=${endDate.toISOString().split("T")[0]}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            productIds: productIds, // Use dynamic productIds
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch available slots");
      }

      const data = await response.json();
      setData(data);
    } catch (error) {
      console.error("Error fetching available slots:", error);
      return null;
    }
  };

  useEffect(() => {
    const getSlots = async () => {
      const slotsData = await fetchAvailableSlots();
      if (slotsData) {
        // Handle the fetched data here
        console.log("Fetched slots data:", slotsData);
      }
    };

    getSlots();
  }, [startDate, endDate]);

  // const data = availableCarsData.data.filter((item) => {
  //   if (selectedOption === "2day") {
  //     return item.isMultiDay === true;
  //   }
  //   return item.isMultiDay === false;
  // });

  const getAvailableCountForDate = (date: Date, slots: any[]) => {
    const dateString = date.toISOString().split("T")[0];
    const availableSlots = slots.filter((slot) => {
      const slotDate = new Date(slot.start).toISOString().split("T")[0];
      return slotDate === dateString;
    });

    if (availableSlots.length === 0) return 0;
    return Math.min(...availableSlots.map((slot) => slot.availableCount));
  };

  return (
    <div className={styles.mainDiv}>
      <div className={styles.container}>
        {/* back button */}
        <div className={styles.backButton} onClick={onPrev}>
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
                  console.log("Previous date:", newDate);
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
                  console.log("Next date:", newDate);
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
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <div
                    className={styles.day}
                    onClick={() => setSelectedDate(date)}
                    style={{
                      cursor: "pointer",
                      backgroundColor: isCurrentDate
                        ? "transparent"
                        : undefined,
                    }}
                  >
                    <div>{dayNum}</div>
                    <div>{dayName}</div>
                  </div>
                  {selectedOption !== "3hr" ? (
                    <div className={styles.avlaibleCars}>
                      <div className={styles.xuv700}>
                        <img
                          src={be05.src}
                          alt="BE.05"
                          className={styles.image}
                        />
                        <div className={styles.carTitle}>BE.05</div>
                        <div className={styles.number}>
                          {getAvailableCountForDate(
                            date,
                            data.find((v) => v.experienceName.includes("BE.05"))
                              ?.slots || []
                          )}
                        </div>
                      </div>
                      <div className={styles.xuv700}>
                        <img
                          src={xuv.src}
                          alt="XUV.ev9"
                          className={styles.image}
                        />
                        <div className={styles.carTitle}>XUV.ev9</div>
                        <div className={styles.number}>
                          {getAvailableCountForDate(
                            date,
                            data.find((v) => v.experienceName.includes("XUV"))
                              ?.slots || []
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className={styles.avlaibleCars}>
                        {/* morning slot */}
                        <div className={styles.xuv700}>
                          <img
                            src={be05.src}
                            alt="BE.05"
                            className={styles.image}
                          />
                          <div className={styles.carTitle}>BE.05</div>
                          <div className={styles.number}>
                            {getAvailableCountForDate(
                              date,
                              data.find((v) =>
                                v.experienceName.includes("BE.05")
                              )?.slots || []
                            )}
                          </div>
                        </div>
                        <div className={styles.xuv700}>
                          <img
                            src={xuv.src}
                            alt="XUV.ev9"
                            className={styles.image}
                          />
                          <div className={styles.carTitle}>XUV.ev9</div>
                          <div className={styles.number}>
                            {getAvailableCountForDate(
                              date,
                              data.find((v) => v.experienceName.includes("XUV"))
                                ?.slots || []
                            )}
                          </div>
                        </div>
                      </div>

                      <div className={styles.avlaibleCars}>
                        {/* Afternoon slot */}
                        <div className={styles.xuv700}>
                          <img
                            src={be05.src}
                            alt="BE.05"
                            className={styles.image}
                          />
                          <div className={styles.carTitle}>BE.05</div>
                          <div className={styles.number}>
                            {getAvailableCountForDate(
                              date,
                              data.find((v) =>
                                v.experienceName.includes("BE.05")
                              )?.slots || []
                            )}
                          </div>
                        </div>
                        <div className={styles.xuv700}>
                          <img
                            src={xuv.src}
                            alt="XUV.ev9"
                            className={styles.image}
                          />
                          <div className={styles.carTitle}>XUV.ev9</div>
                          <div className={styles.number}>
                            {getAvailableCountForDate(
                              date,
                              data.find((v) => v.experienceName.includes("XUV"))
                                ?.slots || []
                            )}
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <div className={styles.nextButton} onClick={onNext}>
          <h1 style={{ marginTop: "0.5rem" }}>Next</h1>
          <IoIosArrowForward />
        </div>
      </div>
    </div>
  );
};

export default AvlaibleCars;
