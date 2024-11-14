import React, { useState, useEffect } from "react";
import styles from "./AvailableCars.module.scss";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import xuv from "../../../../../../assets/Xuv_icon2.png";
import be05 from "../../../../../../assets/be05_icon2.png";
import {
  DaySchedule,
  ProductExperience,
  ProductSlots,
  ProductTimeSlots,
  ScheduleResponse,
  Slot,
  SlotInfo,
  TabDataGroup,
} from "./schedule.model";

const AvailableCars = ({ onNext, onPrev }: { onNext: any; onPrev: any }) => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(new Date());
  const [data, setData] = useState<ProductExperience[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [selectedTab, setSelectedTab] = useState<"multi-day" | "time-slot">(
    "time-slot"
  );
  const [tabData, setTabData] = useState<TabDataGroup[]>([]);
  const [availableTabs, setAvailableTabs] = useState<
    ("multi-day" | "time-slot")[]
  >([]);
  const [selectedSlots, setSelectedSlots] = useState<{
    [key: string]: {
      productId: string;
      productExperienceId: string;
      quantity: number;
      scheduleId: string;
      slotId: string;
      start: string;
      end: string;
    };
  }>({});

  //Data from local storage
  const FormData =
    typeof window !== "undefined" ? localStorage.getItem("FormData") : null;
  const campainCode =
    typeof window !== "undefined" ? localStorage.getItem("campainCode") : null;
  const selectedVehicles =
    typeof window !== "undefined"
      ? localStorage.getItem("selectedVehicles")
      : null;
  const parsedFormData = FormData ? JSON.parse(FormData) : null;
  const parsedSelectedVehicles = selectedVehicles
    ? JSON.parse(selectedVehicles)
    : null;
  console.log(parsedFormData);
  console.log(campainCode);
  console.log(parsedSelectedVehicles);

  //fetching the product ids of the selected vehicles
  const productIds = parsedSelectedVehicles.map((vehicle: any) => vehicle.id);
  console.log(productIds);

  //fetching the start and end date
  useEffect(() => {
    const baseDate = selectedDate || new Date();
    const start = new Date(baseDate);
    start.setDate(start.getDate() + 1); // Add 1 to start date
    const end = new Date(start);
    end.setDate(start.getDate() + 5 + 1); // Add 1 to end date

    console.log("Start date:", start.toISOString());
    console.log("End date:", end.toISOString());

    setStartDate(start);
    setEndDate(end);
  }, [selectedDate, onNext]);

  console.log(startDate.toISOString().split("T")[0]);
  console.log(endDate.toISOString().split("T")[0]);

  //fetching the available slots
  const fetchAvailableSlots = async () => {
    try {
      const pincode = parsedFormData.pincode;
      console.log(pincode);

      setIsLoading(true);
      const response = await fetch(
        `http://localhost:3002/api/v1/product-experiences/products/available-slots?pincode=${pincode}&campaignCode=${campainCode}&startDate=${startDate.toISOString().split("T")[0]}&endDate=${endDate.toISOString().split("T")[0]}`,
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

      const data: ScheduleResponse = await response.json();
      return data.data;
    } catch (error) {
      console.error("Error fetching available slots:", error);
      setError("Failed to fetch available slots");
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  console.log(data);
  console.log(availableTabs);

  //processing the slots
  const processSlots = (slotsData: ProductExperience[]): TabDataGroup[] => {
    const slotsByType: Record<"multi-day" | "time-slot", SlotInfo[]> = {
      "multi-day": [],
      "time-slot": [],
    };

    // Group slots by type and date
    slotsData.forEach((experience) => {
      const slotType = experience.isMultiDay ? "multi-day" : "time-slot";

      experience.slots.forEach((slot) => {
        const startDate = new Date(slot.start);
        const dateKey = startDate.toISOString().split("T")[0];
        const timeKey = startDate.toISOString().split("T")[1];

        const slotInfo: SlotInfo = {
          ...slot,
          dateKey,
          timeKey,
          startDate,
          productId: experience.productId,
          productName: experience.experienceName,
        };

        slotsByType[slotType].push(slotInfo);
      });
    });

    // Group slots by date for each type
    const groupedData: TabDataGroup[] = Object.entries(slotsByType).map(
      ([slotType, slots]) => {
        // Group by date
        const byDate = slots.reduce<Record<string, DaySchedule>>(
          (acc, slot) => {
            const dateKey = slot.dateKey;
            if (!acc[dateKey]) {
              acc[dateKey] = {
                date: slot.startDate,
                products: {},
              };
            }

            if (slotType === "time-slot") {
              // Initialize product time slots if not exists
              if (!acc[dateKey].products[slot.productName]) {
                (acc[dateKey].products as ProductTimeSlots)[slot.productName] =
                  {
                    morning: [],
                    evening: [],
                  };
              }

              // Get hour to determine if morning or evening
              const hour = new Date(slot.start).getHours();
              const timeSlots = acc[dateKey].products as ProductTimeSlots;

              // Consider slots before 12:00 as morning slots
              if (hour < 12) {
                timeSlots[slot.productName].morning.push(slot);
              } else {
                timeSlots[slot.productName].evening.push(slot);
              }
            } else {
              // For multi-day, keep the existing logic
              (acc[dateKey].products as ProductSlots)[slot.productName] = slot;
            }

            return acc;
          },
          {}
        );

        return {
          slotType: slotType as "multi-day" | "time-slot",
          slots: Object.values(byDate),
        };
      }
    );

    return groupedData;
  };

  // const getCurrentDateSlots = (
  //   data: ProductExperience[],
  //   selectedTab: "multi-day" | "time-slot",
  //   currentDate: Date
  // ): TabDataGroup[] => {
  //   const currentDateString = currentDate.toISOString().split("T")[0];

  //   return processSlots(data)
  //     .filter((group) => group.slotType === selectedTab)
  //     .map((group) => ({
  //       ...group,
  //       slots: group.slots.filter(
  //         (slot) =>
  //           new Date(slot.date).toISOString().split("T")[0] ===
  //           currentDateString
  //       ),
  //     }))
  //     .filter((group) => group.slots.length > 0); // Ensure we only keep groups with slots
  // };
  // const currentDate = new Date(); // or use selectedDate if you want to use a specific date
  // const displayData2 = getCurrentDateSlots(data, selectedTab, currentDate);
  // console.log(displayData2);

  //Function that returns data only for the selected tab
  const displayData = processSlots(data).filter(
    (group) => group.slotType === selectedTab
  );
  console.log(displayData);

  //display the car avalaiblity for short test drive
  const short_test_drive_count = (
    date: Date,
    name: string,
    slot: "morning" | "evening"
  ) => {
    const targetDateString = new Date(date).toISOString().split("T")[0];
    const currentDateSlots = displayData[0].slots.find(
      (slot) =>
        new Date(slot.date).toISOString().split("T")[0] === targetDateString
    );
    if (!currentDateSlots) {
      console.error("No slots found for the given date.");
      return 0;
    }
    const be05Slots =
      name === "XUV.e9"
        ? currentDateSlots?.products["XUV.e9 Test Drive Experience (3 Hours)"]
        : currentDateSlots?.products["BE.05 Test Drive Experience (3 Hours)"];
    if (!be05Slots) {
      console.error(`No slots found for ${name}`);
      return 0;
    }
    const selectedSlotArray = be05Slots[slot];
    if (!selectedSlotArray || selectedSlotArray.length === 0) {
      console.error(`No ${slot} slots available for ${name}`);
      return 0;
    }
    return selectedSlotArray[0].availableCount;
  };

  //display the car avalaiblity for long test drive
  const long_test_drive_count = (date: Date, name: string) => {
    const currentDateSlots = displayData[0].slots.find(
      (slot) => new Date(slot.date).toDateString() === date.toDateString()
    );
    console.log(currentDateSlots);
    if (!currentDateSlots) {
      console.error("No slots found for the given date.");
      return 0;
    }
    const vehical =
      name === "XUV.e9"
        ? currentDateSlots?.products[
            "XUV.e9 Extended Test Drive Experience (2 Days)"
          ]
        : currentDateSlots?.products[
            "BE.05 Extended Test Drive Experience (2 Days)"
          ];
    console.log(vehical);

    if (!vehical) {
      console.error(`No slots found for ${name}`);
      return 0;
    }
    return vehical.availableCount;
  };

  useEffect(() => {
    const getSlots = async () => {
      const slotsData = await fetchAvailableSlots();
      if (slotsData) {
        setData(slotsData);
        const processedData = processSlots(slotsData);
        setTabData(processedData);
        setAvailableTabs(processedData.map((d) => d.slotType));
        console.log("Processed slots data:", processedData);
      }
    };

    getSlots();
  }, [startDate, endDate]);

  // const handleSlotSelection = (
  //   date: Date,
  //   slots: SlotInfo[],
  //   products: ProductExperience[]
  // ) => {
  //   setSelectedSlots((prev) => {
  //     const dateKey = date.toISOString().split("T")[0];
  //     const newSlots = { ...prev };
  //     const key = `${dateKey}`;

  //     if (newSlots[key]) {
  //       // If slot is already selected, unselect it
  //       delete newSlots[key];
  //     } else {
  //       // Add new slot selections for both vehicles
  //       products.forEach((product) => {
  //         const productSlot = slots.find(
  //           (slot) =>
  //             slot.productId === product.productId &&
  //             new Date(slot.start).toISOString().split("T")[0] === dateKey
  //         );

  //         if (productSlot) {
  //           newSlots[`${product.productId}-${dateKey}`] = {
  //             productExperienceId: product.productExperienceId,
  //             quantity: Math.min(
  //               productSlot.availableCount,
  //               parsedFormData.quantity
  //             ),
  //             scheduleId: productSlot.scheduleId,
  //             slotId: productSlot.slotId,
  //             start: new Date(productSlot.start).toISOString(),
  //             end: new Date(productSlot.end).toISOString(),
  //           };
  //         }
  //       });
  //     }

  //     localStorage.setItem(
  //       "selectedSlots",
  //       JSON.stringify(Object.values(newSlots))
  //     );
  //     return newSlots;
  //   });
  // };

  const onNextHandler = () => {
    const selectedSlotsArray = Object.values(selectedSlots);
    if (selectedSlotsArray.length === 0) {
      setErrorMessage("Please select a slot for your test drive");
      return;
    }

    // Verify all selected vehicles have slots
    const selectedVehiclesData = JSON.parse(
      localStorage.getItem("selectedVehicles") || "[]"
    );
    const allVehiclesHaveSlots = selectedVehiclesData.every((vehicle: any) =>
      selectedSlotsArray.some((slot) =>
        slot.productExperienceId.includes(vehicle.id)
      )
    );

    if (!allVehiclesHaveSlots) {
      setErrorMessage("Please select slots for all selected vehicles");
      return;
    }

    onNext();
  };

  return (
    <div className={styles.mainDiv}>
      <div className={styles.container}>
        {/* back button */}
        <div className={styles.backButton} onClick={onPrev}>
          <IoIosArrowBack />
        </div>
        {
          <>
            <div className={styles.title}>
              <h1>Select date & time slot</h1>
            </div>

            <div className={styles.buttons}>
              {availableTabs.map((tab) => (
                <div
                  className={styles.button}
                  onClick={() => setSelectedTab(tab)}
                  style={{
                    backgroundColor:
                      selectedTab === tab ? "#3e515e" : "#171716",
                    cursor: "pointer",
                  }}
                >
                  {tab === "multi-day" ? "Long Test Drive" : "Short Test Drive"}
                </div>
              ))}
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
                        // style={{
                        //   cursor: "pointer",
                        //   backgroundColor: isCurrentDate
                        //     ? "transparent"
                        //     : undefined,
                        // }}
                      >
                        <div>{dayNum}</div>
                        <div>{dayName}</div>
                      </div>
                      {selectedTab === "multi-day" ? (
                        <div
                          className={`${styles.avlaibleCars} ${
                            Object.keys(selectedSlots).some((key) =>
                              key.includes(date.toISOString().split("T")[0])
                            )
                              ? styles.selected
                              : ""
                          }`}
                          onClick={() => {
                            const multiDayData = data.filter(
                              (product) => product.isMultiDay
                            );

                            const extractSlotData = (
                              product: ProductExperience
                            ) => {
                              const slot = product.slots.find(
                                (slot) =>
                                  new Date(slot.start).toDateString() ===
                                  date.toDateString()
                              );
                              return {
                                productExperienceId:
                                  product.productExperienceId,
                                quantity: slot?.availableCount || 0,
                                scheduleId: slot?.scheduleId,
                                slotId: slot?.slotId,
                                start: slot?.start,
                                end: slot?.end,
                              };
                            };

                            const slotDataArray =
                              multiDayData.map(extractSlotData);
                            console.log(slotDataArray);

                            // Update the selectedSlots state
                            setSelectedSlots((prev) => {
                              const newSlots = {};
                              slotDataArray.forEach((slotData) => {
                                if (slotData.productExperienceId) {
                                  newSlots[slotData.productExperienceId] =
                                    slotData;
                                }
                              });
                              return newSlots;
                            });
                          }}
                        >
                          <div className={styles.xuv700}>
                            <img
                              src={be05.src}
                              alt="BE.05"
                              className={styles.image}
                            />
                            <div className={styles.carTitle}>BE.05</div>
                            <div className={styles.number}>
                              {long_test_drive_count(date, "BE.05")}
                            </div>
                          </div>
                          <div className={styles.xuv700}>
                            <img
                              src={xuv.src}
                              alt="XUV.e9"
                              className={styles.image}
                            />
                            <div className={styles.carTitle}>XUV.e9</div>
                            <div className={styles.number}>
                              {long_test_drive_count(date, "XUV.e9")}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div
                            className={styles.avlaibleCars}
                            onClick={() => {
                              const multiDayData = data.filter(
                                (product) => product.isMultiDay
                              );
                              console.log(data);
                              console.log(multiDayData);
                              const extractSlotData = (
                                product: ProductExperience
                              ) => {
                                const slot = product.slots?.find(
                                  (slot) =>
                                    new Date(slot.start).toDateString() ===
                                    date.toDateString()
                                );
                                return {
                                  productExperienceId:
                                    product.productExperienceId,
                                  quantity: slot?.availableCount || 0,
                                  scheduleId: slot?.scheduleId,
                                  slotId: slot?.slotId,
                                  start: slot?.start,
                                  end: slot?.end,
                                };
                              };

                              const slotDataArray =
                                multiDayData.map(extractSlotData);
                              console.log(slotDataArray);

                              // Update the selectedSlots state
                              setSelectedSlots((prev) => {
                                if (Object.keys(prev).length === 0) {
                                  // If the state is empty, add the data right away
                                  const newSlots = {};
                                  slotDataArray.forEach((slotData) => {
                                    if (slotData.productExperienceId) {
                                      newSlots[slotData.productExperienceId] =
                                        slotData;
                                    }
                                  });
                                  return newSlots;
                                } else {
                                  // If the state is not empty, replace the data
                                  const newSlots = {};
                                  slotDataArray.forEach((slotData) => {
                                    if (slotData.productExperienceId) {
                                      newSlots[slotData.productExperienceId] =
                                        slotData;
                                    }
                                  });
                                  return newSlots;
                                }
                              });
                            }}
                          >
                            {/* morning slot */}
                            <div className={styles.xuv700}>
                              <img
                                src={be05.src}
                                alt="BE.05"
                                className={styles.image}
                              />
                              <div className={styles.carTitle}>BE.05</div>
                              <div className={styles.number}>
                                {short_test_drive_count(
                                  date,
                                  "BE.05",
                                  "morning"
                                )}
                              </div>
                            </div>
                            <div className={styles.xuv700}>
                              <img
                                src={xuv.src}
                                alt="XUV.ev9"
                                className={styles.image}
                              />
                              <div className={styles.carTitle}>XUV.e9</div>
                              <div className={styles.number}>
                                {short_test_drive_count(
                                  date,
                                  "XUV.e9",
                                  "morning"
                                )}
                              </div>
                            </div>
                          </div>

                          <div
                            className={styles.avlaibleCars}
                            onClick={() => {
                              const multiDayData = data.filter(
                                (product) => product.isMultiDay
                              );
                              console.log(data);
                              console.log(multiDayData);
                              const extractSlotData = (
                                product: ProductExperience
                              ) => {
                                const slot = product.slots?.find(
                                  (slot) =>
                                    new Date(slot.start).toDateString() ===
                                    date.toDateString()
                                );
                                return {
                                  productExperienceId:
                                    product.productExperienceId,
                                  quantity: slot?.availableCount || 0,
                                  scheduleId: slot?.scheduleId,
                                  slotId: slot?.slotId,
                                  start: slot?.start,
                                  end: slot?.end,
                                };
                              };

                              const slotDataArray =
                                multiDayData.map(extractSlotData);
                              console.log(slotDataArray);

                              // Update the selectedSlots state
                              setSelectedSlots((prev) => {
                                if (Object.keys(prev).length === 0) {
                                  // If the state is empty, add the data right away
                                  const newSlots = {};
                                  slotDataArray.forEach((slotData) => {
                                    if (slotData.productExperienceId) {
                                      newSlots[slotData.productExperienceId] =
                                        slotData;
                                    }
                                  });
                                  return newSlots;
                                } else {
                                  // If the state is not empty, replace the data
                                  const newSlots = {};
                                  slotDataArray.forEach((slotData) => {
                                    if (slotData.productExperienceId) {
                                      newSlots[slotData.productExperienceId] =
                                        slotData;
                                    }
                                  });
                                  return newSlots;
                                }
                              });
                            }}
                          >
                            {/* Afternoon slot */}
                            <div className={styles.xuv700}>
                              <img
                                src={be05.src}
                                alt="BE.05"
                                className={styles.image}
                              />
                              <div className={styles.carTitle}>BE.05</div>
                              <div className={styles.number}>
                                {short_test_drive_count(
                                  date,
                                  "BE.05",
                                  "evening"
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
                                {short_test_drive_count(
                                  date,
                                  "XUV.e9",
                                  "evening"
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
          </>
        }
        {
          // other error message
          errorMessage !== "" && (
            <div className={styles.error}>{errorMessage}</div>
          )
        }
        {errorMessage === "" && <div style={{ height: "1rem" }}></div>}
        <div
          className={styles.nextButton}
          onClick={() => {
            if (Object.keys(selectedSlots).length > 0) {
              localStorage.setItem(
                "selectedSlots",
                JSON.stringify(selectedSlots)
              );
              onNext();
            }
          }}
          style={{
            pointerEvents:
              Object.keys(selectedSlots).length > 0 ? "auto" : "none",
            opacity: Object.keys(selectedSlots).length > 0 ? 1 : 0.5,
          }}
        >
          <h1 style={{ marginTop: "0.5rem" }}>Next</h1>
          <IoIosArrowForward />
        </div>
      </div>
    </div>
  );
};

export default AvailableCars;
