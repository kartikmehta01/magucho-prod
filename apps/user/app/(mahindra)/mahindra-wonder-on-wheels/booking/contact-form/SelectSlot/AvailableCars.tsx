"use client";
import React, { useState, useEffect, useCallback } from "react";
import styles from "./AvailableCars.module.scss";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import xuv from "../../../../../../assets/Xuv_icon2.png";
import be05 from "../../../../../../assets/be05_icon2.png";
import { useAppContext } from "provider/StoreProvider";
import slot_bg from "../../../../../../assets/slots_bg.png";
import be6e_logo from "../../../../../../assets/be_6e_logo_he.png";
import xuv_logo from "../../../../../../assets/xev_9e_logo_he.png";
import { MonthSelector } from "./MonthSelector";

import {
  DaySchedule,
  ProductExperience,
  ProductSlots,
  ProductTimeSlots,
  ScheduleResponse,
  SlotInfo,
  TabDataGroup,
} from "./schedule.model";
import { useRouter } from "next/navigation";
import CustomButton from "../../../Home/AnimatedButton/Button";

const AvailableCars = ({ onNext, onPrev }: { onNext: any; onPrev: any }) => {
  // date state
  const { campaignCode, setCampaignCode } = useAppContext();
  const [selectedDate, setSelectedDate] = useState<Date | null>(() => {
    const tomorrow = new Date();
    tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
    tomorrow.setUTCHours(tomorrow.getUTCHours() + 5);
    tomorrow.setUTCMinutes(tomorrow.getUTCMinutes() + 30);
    return tomorrow;
  });
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(new Date());

  // raw data
  const [data, setData] = useState<ProductExperience[]>([]);
  const [isRightArrowDisabled, setIsRightArrowDisabled] = useState<boolean>(false);
  const [isLeftArrowDisabled, setIsLeftArrowDisabled] = useState<boolean>(false);

  // loading state
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  // processed data
  const [selectedTab, setSelectedTab] = useState<"multi-day" | "time-slot">(
    "time-slot"
  );
  const [tabData, setTabData] = useState<TabDataGroup[]>([]);
  const [availableTabs, setAvailableTabs] = useState<
    ("multi-day" | "time-slot")[]
  >([]);
  const [selectedSlots, setSelectedSlots] = useState<{
    [key: string]: {
      productExperienceId: string;
      quantity: number;
      scheduleId: string;
      slotId: string;
      start: string;
      end: string;
    };
  }>({});

  const [selectedVehiclesAndQuantity, setSelectedVehiclesAndQuantity] =
    useState<
      {
        productId: string;
        quantity: number;
        name: string;
      }[]
    >([]);
  const [pincode, setPincode] = useState<string | null>(null);
  const [productIds, setProductIds] = useState<string[]>([]);
  const [enabled, setEnabled] = useState<boolean>(false);
  const router = useRouter();
  const [submitLoading, setSubmitLoading] = useState<boolean>(false);
  //Access of the vehical for the previous page
  const { vehicles, setVehicles } = useAppContext();

  //Data from local storage
  // const FormData =
  //   typeof window !== "undefined" ? localStorage.getItem("FormData") : null;
  // const campainCode =
  //   typeof window !== "undefined" ? localStorage.getItem("campainCode") : null;
  // const selectedVehicles =
  //   typeof window !== "undefined"
  //     ? localStorage.getItem("selectedVehicles")
  //     : null;
  // // const parsedFormData = FormData ? JSON.parse(FormData) : null;
  // const parsedSelectedVehicles = selectedVehicles
  //   ? JSON.parse(selectedVehicles)
  //   : null;

  // console.log(campainCode);
  // console.log(parsedSelectedVehicles);

  //fetching the start and end date
  useEffect(() => {
    // user should be only able to select the date from tommorrow
    const tomorrow = new Date();
    tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
    tomorrow.setUTCHours(tomorrow.getUTCHours() + 5, 30);
    const start = selectedDate || tomorrow;

    const currentMonth = start.toLocaleString("en-US", { month: "long" });
    console.log("currentMonth", currentMonth);

    const minDate = currentMonth === "December" ? new Date(2024, 11, 8) : new Date(2025, 0, 1);
    const currentDate = new Date();
    const effectiveStartDate = currentDate >= minDate ? currentDate : minDate;
    effectiveStartDate.setUTCHours(effectiveStartDate.getUTCHours() + 5); 
    effectiveStartDate.setUTCMinutes(effectiveStartDate.getUTCMinutes() + 30);
    if(start <= effectiveStartDate) {
      setIsLeftArrowDisabled(true);
    }
    else {
      setIsLeftArrowDisabled(false);
    }

    // Calculate the last day of the start date's month
    const lastDayOfMonth = new Date(start.getFullYear(), start.getMonth() + 1, 0);
    lastDayOfMonth.setUTCHours(lastDayOfMonth.getUTCHours() + 5);
    lastDayOfMonth.setUTCMinutes(lastDayOfMonth.getUTCMinutes() + 30);

    // Calculate the default end date (5 days ahead of start date)
    let end = new Date(start);
    end.setUTCDate(start.getUTCDate() + 5);

    console.log("start", start, "end", end, "lastDayOfMonth", lastDayOfMonth);

    // If the calculated end date exceeds the last day of the month, cap it to the month's last day
    if (end >= lastDayOfMonth) {
      setIsRightArrowDisabled(true);
      end = lastDayOfMonth;
    }
    else {
      setIsRightArrowDisabled(false);
    }

    setStartDate(start);
    end.setUTCDate(end.getUTCDate() + 1);
    setEndDate(end);
  }, [selectedDate]);

  useEffect(() => {
    const locationData =
      typeof window !== "undefined"
        ? localStorage.getItem("locationData")
        : null;
    const parsedLocationData = locationData ? JSON.parse(locationData) : null;
    const selectedVehicles =
      typeof window !== "undefined"
        ? localStorage.getItem("selectedVehicles")
        : null;

    const parsedSelectedVehicles = selectedVehicles
      ? JSON.parse(selectedVehicles)
      : null;

    setIsLoading(true);
    setPincode(parsedLocationData?.pincode);
    setSelectedVehiclesAndQuantity(parsedSelectedVehicles);
    // console.log(parsedSelectedVehicles);
    setProductIds(parsedSelectedVehicles.map((vehicle: any) => vehicle.id));
    console.log("selectedVehiclesAndQuantity", parsedSelectedVehicles);
    console.log(
      "productIds",
      parsedSelectedVehicles.map((vehicle: any) => vehicle.id)
    );
    console.log("campaignCode", campaignCode);
    console.log("pincode", parsedLocationData?.pincode);
  }, []);

  //fetching the available slots
  const fetchAvailableSlots = async () => {
    try {
      endDate.setUTCHours(endDate.getUTCHours() - 5);
      endDate.setUTCMinutes(endDate.getUTCMinutes() - 30);
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/product-experiences/products/available-slots?pincode=${pincode}&campaignCode=${campaignCode}&startDate=${startDate.toISOString()}&endDate=${endDate.toISOString()}`,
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
    }
  };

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
          productExperienceId: experience.productExperienceId,
          productId: experience.productId,
          productName: experience.experienceName,
          isMultiDay: experience.isMultiDay,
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
  // console.log(displayData);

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
    // console.log(currentDateSlots);
    if (!currentDateSlots) {
      // console.error("No slots found for the given date.");
      return 0;
    }
    const be05Slots: any =
      name === "XEV 9e"
        ? currentDateSlots?.products["XEV 9e Test Drive Experience (3 Hours)"]
        : currentDateSlots?.products["BE 6e Test Drive Experience (3 Hours)"];
    if (!be05Slots) {
      console.error(`No slots found for ${name}`);
      return 0;
    }
    const selectedSlotArray = be05Slots[slot];
    if (!selectedSlotArray || selectedSlotArray.length === 0) {
      console.error(`No ${slot} slots available for ${name}`);
      return 0;
    }
    // console.log(
    //   "here",
    //   selectedSlotArray[0].availableCount,
    //   selectedVehiclesAndQuantity?.find((vehicle: any) => vehicle.name === name)
    //     ?.quantity
    // );
    const slots = Math.min(
      selectedSlotArray[0].availableCount,
      selectedVehiclesAndQuantity?.find((vehicle: any) => vehicle.name === name)
        ?.quantity || 1
    );
    return slots;
  };
  // console.log(selectedVehiclesAndQuantity);
  // const someting = short_test_drive_count(new Date(), "BE 6e", "morning");
  // console.log(someting);

  //display the car avalaiblity for long test drive
  const long_test_drive_count = (date: Date, name: string) => {
    const currentDateSlots = displayData[0].slots.find(
      (slot) => new Date(slot.date).toDateString() === date.toDateString()
    );
    if (!currentDateSlots) {
      // console.error("No slots found for the given date.");
      return 0;
    }
    const vehical: any =
      name === "XEV 9e"
        ? currentDateSlots?.products[
            "XEV 9e Extended Test Drive Experience (2 Days)"
          ]
        : currentDateSlots?.products[
            "BE 6e Extended Test Drive Experience (2 Days)"
          ];

    if (!vehical) {
      console.error(`No slots found for ${name}`);
      return 0;
    }

    const slots = Math.min(
      vehical.availableCount,
      selectedVehiclesAndQuantity?.find((vehicle: any) => vehicle.name === name)
        ?.quantity || 1
    );
    return slots;
  };

  const getSlots = async () => {
    setIsLoading(true);
    const slotsData = await fetchAvailableSlots();
    if (slotsData) {
      setData(slotsData);
      console.log(slotsData);
      const processedData = processSlots(slotsData);
      setTabData(processedData);
      setAvailableTabs(
        processedData
          .map((d) => d.slotType)
          .sort((a, b) => (a === "time-slot" ? -1 : 1))
      );
      setIsLoading(false);
    }
  };

  const handleSlotsCallback = useCallback(() => {
    if (
      startDate !== null &&
      endDate !== null &&
      pincode !== null &&
      campaignCode !== null
    ) {
      getSlots();
    }
  }, [startDate, endDate, pincode, campaignCode]);

  useEffect(() => {
    handleSlotsCallback();
  }, [handleSlotsCallback]);

  const handleSlotSelection = (
    date: Date,
    slots: SlotInfo[],
    products: ProductExperience[],
    isMultiDay?: boolean,
    timeOfDay?: "morning" | "evening"
  ) => {
    setErrorMessage("");

    setSelectedSlots((prev) => {
      const dateKey = date.toISOString().split("T")[0];
      const newSlots: {
        [key: string]: {
          productExperienceId: string;
          productId: string;
          quantity: number;
          scheduleId: string;
          slotId: string;
          start: string;
          end: string;
          isMultiDay: boolean;
          slotType: "multi-day" | "time-slot";
        };
      } = {}; // Start with empty object to ensure only one slot is selected
      // Check if we're clicking on an already selected slot
      const isDeselecting = Object.keys(prev).some(
        (key) =>
          key.includes(dateKey) && (timeOfDay ? key.includes(timeOfDay) : true)
      );

      if (isDeselecting) {
        return {}; // Clear all selections
      }

      // Add new slot selections for the vehicles
      products.forEach((product) => {
        const productSlot = slots.find(
          (slot) =>
            slot.productId === product.productId &&
            new Date(slot.start).toISOString().split("T")[0] === dateKey &&
            slot.type === (isMultiDay ? "multi-day" : "time-slot")
        );

        if (productSlot) {
          // console.log(productSlot.availableCount);
          // console.log(
          //   selectedVehiclesAndQuantity?.find(
          //     (vehicle: any) => vehicle.id === product.productId
          //   )?.quantity
          // );
          // console.log(selectedVehiclesAndQuantity);
          const slotKey = timeOfDay
            ? `${product.productId}-${dateKey}-${timeOfDay}`
            : `${product.productId}-${dateKey}`;

          newSlots[slotKey as string] = {
            productId: product.productId,
            productExperienceId: product.productExperienceId,
            quantity: Math.min(
              productSlot.availableCount,
              selectedVehiclesAndQuantity?.find(
                (vehicle: any) => vehicle.id === product.productId
              )?.quantity || 0
            ),
            scheduleId: productSlot.scheduleId,
            slotId: productSlot.slotId,
            start: new Date(productSlot.start).toISOString(),
            end: new Date(productSlot.end).toISOString(),
            isMultiDay: isMultiDay || false,
            slotType: isMultiDay ? "multi-day" : "time-slot",
          };
        }
      });

      localStorage.setItem(
        "selectedSlots",
        JSON.stringify(Object.values(newSlots))
      );

      return newSlots;
    });
  };

  const isVehicleSelected = (name: string) => {
    return selectedVehiclesAndQuantity?.some((item) => item.name === name);
  };


  const onNextHandler = async () => {
    const selectedSlotsArray = Object.values(selectedSlots);
    if (selectedSlotsArray.length === 0) {
      setErrorMessage("Please select a slot for your test drive");
      return;
    }

    onNext();
  };

  const isShortTestDriveValid = (date: Date, slot: "morning" | "evening") => {
    const count1 = short_test_drive_count(date, "XEV 9e", slot);
    const count2 = short_test_drive_count(date, "BE 6e", slot);
    if (isVehicleSelected("XEV 9e") && isVehicleSelected("BE 6e")) {
      return count1 > 0 && count2 > 0;
    } else if (isVehicleSelected("XEV 9e")) {
      return count1 > 0;
    } else if (isVehicleSelected("BE 6e")) {
      return count2 > 0;
    }
    return false;
  };

  const isLongTestDriveValid = (date: Date) => {
    const count1 = long_test_drive_count(date, "XEV 9e");
    const count2 = long_test_drive_count(date, "BE 6e");
    if (isVehicleSelected("XEV 9e") && isVehicleSelected("BE 6e")) {
      return count1 > 0 && count2 > 0;
    } else if (isVehicleSelected("XEV 9e")) {
      return count1 > 0;
    } else if (isVehicleSelected("BE 6e")) {
      return count2 > 0;
    }
    return false;
  };

  return (
    <div className={styles.mainDiv}>
      <div className={styles.container}>
        {/* back button */}
        <div className={styles.backButton} onClick={onPrev}>
          <IoIosArrowBack />
        </div>
        <div className={styles.titleContainer}>
          <div className={styles.title}>
            <h1>Select pickup date</h1>
            <h3>Experience the eSUVs at the location and time of your choice - During weekends or even during your daily drive to work.</h3>

          </div>

          
          <div className={styles.buttons}>
            {availableTabs.map((tab) => (
              <div
                key={tab}
                className={styles.button}
                onClick={() => setSelectedTab(tab)}
                style={{
                  backgroundColor: selectedTab === tab ? "#FFFFFF4D" : "#323E48",
                  color: selectedTab === tab ? "#FFFFFF" : "#ACBAC5",
                  fontWeight: selectedTab === tab ? "600" : "600",
                  borderRadius: selectedTab === tab ? "10px" : "0px",
                  gap: "6px",
                  cursor: "pointer",
                  width: tab === 'multi-day' ? "55%" : "45%",
                }}
              >
                <div>
                  {tab === "multi-day" ? "Long Drive" : "Short Drive"}
                </div>
                <div style={{ fontSize: "12px", fontWeight: "300", marginTop: "" }}>
                  {tab === "multi-day"
                    ? "Keep the eSUVs for 2 days"
                    : "Drive upto 2 hours"}
                </div>
              </div>
            ))}
          </div>
          <div
            className={styles.avlaibleCarsContainer}
            style={{ backgroundImage: `url(${slot_bg.src})` }}
          >
            <div className={styles.dates}>
              {/* <h1 style={{ fontSize: "20px", fontFamily: "var(--font-oxanium)" }}>
                {selectedDate
                  ? selectedDate.toLocaleString("en-US", {
                      month: "long",
                      year: "numeric",
                    })
                  : new Date().toLocaleString("en-US", {
                      month: "long",
                      year: "numeric",
                    })}
              </h1> */}
              <div style={{position: "relative"}}>
              <MonthSelector
                onMonthChange={(start, end) => {
                  console.log("start",start, "end",end);
                  start.setUTCHours(start.getUTCHours() + 5);
                  start.setUTCMinutes(start.getUTCMinutes() + 30);
                  setSelectedDate(start);
                  console.log("selectedDate",start);
                }}
              />
              </div>
              <div className={styles.moveButtons}>
                {!isLeftArrowDisabled && selectedDate &&
                  selectedDate.toDateString() !==
                    new Date(
                      new Date().setUTCDate(new Date().getUTCDate() + 1)
                    ).toDateString() && (

                    <div
                      className={styles.moveButton}
                      onClick={() => {
                        const newDate = selectedDate
                          ? new Date(selectedDate)
                          : new Date();
                        newDate.setUTCDate(newDate.getUTCDate() - 6);
                        setSelectedDate(newDate);
                      }}
                    >
                      <IoIosArrowBack />
                    </div>
                  )}
                {!isRightArrowDisabled && (
                <div
                  className={styles.moveButton}
                  onClick={() => {
                    const newDate = selectedDate
                      ? new Date(selectedDate)
                      : new Date();
                    newDate.setUTCDate(newDate.getUTCDate() + 6);
                    setSelectedDate(newDate);
                  }}
                >
                  <IoIosArrowForward />
                </div>
                )}
              </div>
            </div>
            <div
              className=""
              style={{
                height: "100%",
                minHeight: "100%",
                display: "flex",
                gap: "10px",
                width: "100%",
              }}
            >
              {selectedTab === "time-slot" && (
                <div className={styles.slotTypeContainer}>
                  <div className="" style={{ width: "100%", height: "38px" }}>
                    {" "}
                  </div>
                  <div
                    className={styles.slotTypeContainer}
                    style={{
                      gap: "10px",
                      justifyContent: "space-around",
                      height: "100%",
                    }}
                  >
                    <div className={styles.slotType + " " + styles.desktop}>
                      First Half
                    </div>
                    <div className={styles.slotType + " " + styles.desktop}>
                      Second Half
                    </div>
                  </div>
                </div>
              )}
              <div
                className={styles.daysOfWeek}
                style={{
                  position: "relative",
                }}
              >
                {[...Array(6)].map((_, index) => {  
                  const baseDate = selectedDate || new Date();
                  const date = new Date(baseDate);
                  date.setUTCDate(baseDate.getUTCDate() + index);
                  const dayNum = date.getDate();
                  const dayName = date.toLocaleString("en-US", {
                    weekday: "short",
                  });
                  const isCurrentDate =
                    date.toDateString() === new Date().toDateString();
                    
                  if(endDate && date > endDate) return null;
                  return (
                    <div
                      key={index}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "10px",
                        height: "100%",
                      }}
                    >
                      <div className={styles.day}>
                        <div>{dayNum}</div>
                        <div className={styles.dayName}>
                          {dayName.toUpperCase()}
                        </div>
                      </div>
                      <div>
                        {selectedTab === "multi-day" ? (
                          <div
                            className={`${styles.avlaibleCars} ${styles.multiDay} ${
                              Object.keys(selectedSlots).some((key) =>
                                key.includes(date.toISOString().split("T")[0])
                              )
                                ? styles.selected
                                : ""
                            }
                          ${
                            !isLongTestDriveValid(date)
                              ? styles.disableSlot
                              : ""
                          }`}
                            onClick={() => {
                              if (!isLongTestDriveValid(date)) {
                                return;
                              }
                              const transformedSlots = data.flatMap((product) =>
                                product.slots.map((slot) => ({
                                  ...slot,
                                  dateKey: new Date(slot.start)
                                    .toISOString()
                                    .split("T")[0],
                                  timeKey: new Date(slot.start)
                                    .toISOString()
                                    .split("T")[1],
                                  startDate: new Date(slot.start),
                                  productId: product.productId,
                                  productName: product.experienceName,
                                  productExperienceId:
                                    product.productExperienceId,
                                  isMultiDay: product.isMultiDay,
                                }))
                              );

                              handleSlotSelection(
                                date,
                                transformedSlots,
                                data,
                                selectedTab === "multi-day" ? true : false
                              );
                            }}
                          >
                            {isLoading ? (
                              <div className={styles.shimmerEffect}></div>
                            ) : (
                              <>
                                {isVehicleSelected("BE 6e") && (
                                  <div className={styles.xuv700}>
                                    <img
                                      src={be6e_logo.src}
                                      alt="BE 6e"
                                      className={styles.image}
                                    />
                                    <div
                                      className={
                                        long_test_drive_count(date, "BE 6e") ===
                                        0
                                          ? styles.numberNotAvailable
                                          : styles.number
                                      }
                                    >
                                      {long_test_drive_count(date, "BE 6e")}
                                    </div>
                                  </div>
                                )}
                              </>
                            )}

                            {isLoading ? (
                              <div className={styles.shimmerEffect}></div>
                            ) : (
                              <>
                                {isVehicleSelected("XEV 9e") && (
                                  <div className={styles.xuv700}>
                                    <img
                                      src={xuv_logo.src}
                                      alt="XEV 9e"
                                      className={styles.image}
                                    />
                                   
                                    <div
                                      className={
                                        long_test_drive_count(
                                          date,
                                          "XEV 9e"
                                        ) === 0
                                          ? styles.numberNotAvailable
                                          : styles.number
                                      }
                                    >
                                      {long_test_drive_count(date, "XEV 9e")}
                                    </div>
                                  </div>
                                )}
                              </>
                            )}
                          </div>
                        ) : (
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              gap: "10px",
                            }}
                          >
                            <div
                              className={styles.slotType}
                              style={{
                                height: "20px",
                                position: "sticky",
                              }}
                            >
                              <div className={styles.desktop + " " + styles.noShowDesktop}>
                                {index === 0 ? "First Half" : ""}
                              </div>
                            </div>
                            <div
                              className={`${styles.avlaibleCars} ${
                                Object.keys(selectedSlots).some(
                                  (key) =>
                                    key.includes(
                                      date.toISOString().split("T")[0]
                                    ) && key.includes("morning")
                                )
                                  ? styles.selected
                                  : ""
                              }
                            ${
                              !isShortTestDriveValid(date, "morning")
                                ? styles.disableSlot
                                : ""
                            }`}
                              onClick={() => {
                                if (!isShortTestDriveValid(date, "morning")) {
                                  return;
                                }
                                const transformedSlots = data.flatMap(
                                  (product) =>
                                    product.slots
                                      .filter(
                                        (slot) =>
                                          new Date(slot.start).getHours() < 12
                                      ) // Only morning slots
                                      .map((slot) => ({
                                        ...slot,
                                        dateKey: new Date(slot.start)
                                          .toISOString()
                                          .split("T")[0],
                                        timeKey: new Date(slot.start)
                                          .toISOString()
                                          .split("T")[1],
                                        startDate: new Date(slot.start),
                                        productId: product.productId,
                                        productExperienceId:
                                          product.productExperienceId,
                                        productName: product.experienceName,
                                        isMultiDay: product.isMultiDay,
                                      }))
                                );
                                handleSlotSelection(
                                  date,
                                  transformedSlots,
                                  data,
                                  selectedTab === "time-slot" ? false : true,
                                  "morning"
                                );
                              }}
                            >
                              {isLoading ? (
                                <div className={styles.shimmerEffect}></div>
                              ) : (
                                <>
                                  {/* morning slot */}
                                  {isVehicleSelected("BE 6e") && (
                                    <div className={styles.xuv700}>
                                      <img
                                        src={be6e_logo.src}
                                        alt="BE 6e"
                                        className={styles.image}
                                      />
                                    
                                      <div
                                        className={
                                          short_test_drive_count(
                                            date,
                                            "BE 6e",
                                            "morning"
                                          ) === 0
                                            ? styles.numberNotAvailable
                                            : styles.number
                                        }
                                      >
                                        {short_test_drive_count(
                                          date,
                                          "BE 6e",
                                          "morning"
                                        )}
                                      </div>
                                    </div>
                                  )}
                                </>
                              )}

                              {isLoading ? (
                                <div className={styles.shimmerEffect}></div>
                              ) : (
                                <>
                                  {isVehicleSelected("XEV 9e") && (
                                    <div className={styles.xuv700}>
                                      <img
                                        src={xuv_logo.src}
                                        alt="XUV.ev9"
                                        className={styles.image}
                                      />
                                      
                                      <div
                                        className={
                                          short_test_drive_count(
                                            date,
                                            "XEV 9e",
                                            "morning"
                                          ) === 0
                                            ? styles.numberNotAvailable
                                            : styles.number
                                        }
                                      >
                                        {short_test_drive_count(
                                          date,
                                          "XEV 9e",
                                          "morning"
                                        )}
                                      </div>
                                    </div>
                                  )}
                                </>
                              )}
                            </div>
                            <div
                              className={styles.slotType}
                              style={{
                                height: "20px",
                                position: "sticky",
                              }}
                            >
                              <div className={styles.desktop + " " + styles.noShowDesktop}>
                                {index === 0 ? "Second Half" : ""}
                              </div>
                            </div>
                            <div
                              className={`${styles.avlaibleCars}  ${
                                Object.keys(selectedSlots).some(
                                  (key) =>
                                    key.includes(
                                      date.toISOString().split("T")[0]
                                    ) && key.includes("evening")
                                )
                                  ? styles.selected
                                  : ""
                              }
                            ${
                              !isShortTestDriveValid(date, "evening")
                                ? styles.disableSlot
                                : ""
                            }`}
                              onClick={() => {
                                if (!isShortTestDriveValid(date, "evening")) {
                                  return;
                                }
                                const transformedSlots = data.flatMap(
                                  (product) =>
                                    product.slots
                                      .filter(
                                        (slot) =>
                                          new Date(slot.start).getHours() >= 12
                                      ) // Only evening slots
                                      .map((slot) => ({
                                        ...slot,
                                        dateKey: new Date(slot.start)
                                          .toISOString()
                                          .split("T")[0],
                                        timeKey: new Date(slot.start)
                                          .toISOString()
                                          .split("T")[1],
                                        startDate: new Date(slot.start),
                                        productId: product.productId,
                                        productExperienceId:
                                          product.productExperienceId,
                                        productName: product.experienceName,
                                        isMultiDay: product.isMultiDay,
                                      }))
                                );
                                handleSlotSelection(
                                  date,
                                  transformedSlots,
                                  data,
                                  selectedTab === "time-slot" ? false : true,
                                  "evening"
                                );
                              }}
                            >
                              {/* evening slot */}
                              {isVehicleSelected("BE 6e") && (
                                <>
                                  {isLoading ? (
                                    <div className={styles.shimmerEffect}></div>
                                  ) : (
                                    <div className={styles.xuv700}>
                                      <img
                                        src={be6e_logo.src}
                                        alt="BE 6e"
                                        className={styles.image}
                                      />
                                      
                                      <div
                                        className={
                                          short_test_drive_count(
                                            date,
                                            "BE 6e",
                                            "evening"
                                          ) === 0
                                            ? styles.numberNotAvailable
                                            : styles.number
                                        }
                                      >
                                        {short_test_drive_count(
                                          date,
                                          "BE 6e",
                                          "evening"
                                        )}
                                      </div>
                                    </div>
                                  )}
                                </>
                              )}
                              {isVehicleSelected("XEV 9e") && (
                                <>
                                  {isLoading ? (
                                    <div className={styles.shimmerEffect}></div>
                                  ) : (
                                    <div className={styles.xuv700}>
                                      <img
                                        src={xuv_logo.src}
                                        alt="XUV.ev9"
                                        className={styles.image}
                                      />
                                      
                                      <div
                                        className={
                                          short_test_drive_count(
                                            date,
                                            "XEV 9e",
                                            "evening"
                                          ) === 0
                                            ? styles.numberNotAvailable
                                            : styles.number
                                        }
                                      >
                                        {short_test_drive_count(
                                          date,
                                          "XEV 9e",
                                          "evening"
                                        )}
                                      </div>
                                    </div>
                                  )}
                                </>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        {
          // other error message
          errorMessage !== "" && (
            <div className={styles.error}>{errorMessage}</div>
          )
        }
        {errorMessage === "" && <div style={{ height: "1rem" }}></div>}

        {/* <div className={styles.nextButton} onClick={onNextHandler}>
          {submitLoading ? (
            <AiOutlineLoading3Quarters className={styles.spinner} />
          ) : (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
                width: "100%",
              }}
            >
              <h1>CONFIRM & PROCEED</h1> <IoIosArrowForward />
            </div>
          )}
        </div> */}  
        <CustomButton
          text="SELECT TIME NEXT"
          onClick={onNextHandler}
          isLoading={submitLoading}
        />
      </div>
    </div>
  );
};


export default AvailableCars;
