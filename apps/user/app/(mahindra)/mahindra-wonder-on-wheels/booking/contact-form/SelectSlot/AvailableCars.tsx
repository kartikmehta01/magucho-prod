"use client";
import React, { useState, useEffect, useCallback } from "react";
import styles from "./AvailableCars.module.scss";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import xuv from "../../../../../../assets/Xuv_icon2.png";
import be05 from "../../../../../../assets/be05_icon2.png";
import { useAppContext } from "provider/StoreProvider";
import slot_bg from "../../../../../../assets/slots_bg.png";
import be6e_logo from "../../../../../../assets/be_6_logo_he.png";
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
  const coolDownHour = 16;
  const { campaignCode, setCampaignCode } = useAppContext();
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  // raw data
  const [data, setData] = useState<ProductExperience[]>([]);
  const [isRightArrowDisabled, setIsRightArrowDisabled] =
    useState<boolean>(false);
  const [isLeftArrowDisabled, setIsLeftArrowDisabled] =
    useState<boolean>(false);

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
  const [selectedVehiclesAndQuantity, setSelectedVehiclesAndQuantity] =
    useState<
      {
        productId: string;
        quantity: number;
        name: string;
      }[]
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

  const [selectedSlotsArray, setSelectedSlotsArray] = useState<
    {
      productExperienceId: string;
      productId: string;
      quantity: number;
      scheduleId: string;
      slotId: string;
      start: string;
      end: string;
      isMultiDay: boolean;
      productName: string;
      timeOfDay?: "morning" | "evening";
    }[]
  >([]);

  useEffect(() => {
    setSelectedSlotsArray([]);
  }, [selectedTab]);

  const [pincode, setPincode] = useState<string | null>(null);
  const [productIds, setProductIds] = useState<string[]>([]);
  const router = useRouter();
  const [submitLoading, setSubmitLoading] = useState<boolean>(false);

  useEffect(() => {
    if (!selectedDate) return;

    const tomorrow = new Date();
    tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
    tomorrow.setUTCHours(tomorrow.getUTCHours() + 5, 30);
    const start = selectedDate || tomorrow;

    const currentMonth = start.toLocaleString("en-US", { month: "long" });
    // console.log("currentMonth", currentMonth);

    const minDate =
      currentMonth === "December"
        ? new Date(2024, 11, 10)
        : new Date(2025, 0, 1);
    const currentDate = new Date();
    const effectiveStartDate = currentDate >= minDate ? currentDate : minDate;
    effectiveStartDate.setUTCHours(effectiveStartDate.getUTCHours() + 5);
    effectiveStartDate.setUTCMinutes(effectiveStartDate.getUTCMinutes() + 30);
    if (start <= effectiveStartDate) {
      setIsLeftArrowDisabled(true);
    } else {
      setIsLeftArrowDisabled(false);
    }
    const lastDayOfMonth = new Date(
      start.getFullYear(),
      start.getMonth() + 1,
      0
    );
    if(currentMonth === "January"){
      lastDayOfMonth.setUTCDate(new Date(2025, 0, 20).getUTCDate());
    }
    // const lastDayOfMonth = new Date(2024, 11, 30);
    // lastDayOfMonth.setUTCHours(lastDayOfMonth.getUTCHours() + 5);
    // lastDayOfMonth.setUTCMinutes(lastDayOfMonth.getUTCMinutes() + 30);
    let end = new Date(start);
    end.setUTCDate(start.getUTCDate() + 5);

    // console.log("start", start, "end", end, "lastDayOfMonth", lastDayOfMonth);
    if (end >= lastDayOfMonth) {
      setIsRightArrowDisabled(true);
      end = lastDayOfMonth;
    } else {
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
    setProductIds(parsedSelectedVehicles.map((vehicle: any) => vehicle.id));
  }, []);

  const fetchAvailableSlots = async () => {
    if (!startDate || !endDate || !pincode || !campaignCode) return;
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
    // console.log("groupedData", groupedData);
    return groupedData;
  };

  const displayData = processSlots(data).filter(
    (group) => group.slotType === selectedTab
  );
  // console.log("displayData", displayData);

  const short_test_drive_count = (
    date: Date,
    name: string,
    slot: "morning" | "evening"
  ) => {
    if(!checkCoolDownHour(date)){
      return 0;
    }
    const targetDateString = new Date(date);
    const currentDateSlots = displayData[0].slots.find(
      (s) =>
        new Date(s.date).toDateString() === targetDateString.toDateString()
    );

    if (!currentDateSlots) {
      return 0;
    }
    const be05Slots: any =
      name === "XEV 9e"
        ? currentDateSlots?.products["XEV 9e Test Drive Experience (3 Hours)"]
        : currentDateSlots?.products["BE 6 Test Drive Experience (3 Hours)"];
    if (!be05Slots) {
      return 0;
    }
    const selectedSlotArray = be05Slots[slot];
    if (!selectedSlotArray || selectedSlotArray.length === 0) {
      console.error(`No ${slot} slots available for ${name}`);
      return 0;
    }
    const slots = Math.min(
      selectedSlotArray[0].availableCount,
      selectedVehiclesAndQuantity?.find((vehicle: any) => vehicle.name === name)
        ?.quantity || 1
    );
    return slots;
  };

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
            "BE 6 Extended Test Drive Experience (2 Days)"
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
      // console.log(slotsData);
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
    timeOfDay?: "morning" | "evening",
    vehicle?: "XEV 9e" | "BE 6"
  ) => {
    setErrorMessage("");

    const filteredSlots = selectedSlotsArray.filter(
      (slot) =>
        slot.slotId === slots[0].slotId &&
        new Date(slot.start).toDateString() ===
          new Date(slots[0].start).toDateString()
    );

    if (filteredSlots.length > 0) {
      setSelectedSlotsArray((prev) =>
        prev.filter(
          (slot) =>
            slot.productExperienceId !== filteredSlots[0].productExperienceId
        )
      );
    } else {
      setSelectedSlotsArray((prev) => {
        const newSlots = {
          productExperienceId: slots[0].productExperienceId,
          productId: slots[0].productId,
          quantity: slots[0].availableCount,
          scheduleId: slots[0].scheduleId,
          slotId: slots[0].slotId,
          start: new Date(slots[0].start).toISOString(),
          end: new Date(slots[0].end).toISOString(),
          isMultiDay: isMultiDay || false,
          productName: vehicle || "",
          timeOfDay: timeOfDay,
          slotType: selectedTab,
        };
        return [
          ...prev.filter((slot) => slot.productId !== slots[0].productId),
          newSlots,
        ];
      });
    }
    localStorage.setItem("selectedSlots", JSON.stringify(selectedSlotsArray));
  };

  const isVehicleSelected = (name: string) => {
    return selectedVehiclesAndQuantity?.some((item) => item.name === name);
  };

  const onNextHandler = async () => {
    if (selectedSlotsArray.length != selectedVehiclesAndQuantity?.length) {
      if(selectedVehiclesAndQuantity?.length === 2 && selectedSlotsArray.length === 1){
        setErrorMessage("Please select a slot for both vehicles");
        return;
      }
      setErrorMessage("Please select a slot for your test drive");
      return;
    }
    const sortedSelectedSlotsArray = [...selectedSlotsArray].sort((a, b) =>
      a.productName.localeCompare(b.productName)
    );
    localStorage.setItem(
      "selectedSlots",
      JSON.stringify(sortedSelectedSlotsArray)
    );
    onNext();
  };

  const checkCoolDownHour = (
    date: Date) => {
    const newDate = new Date();
    let hour = newDate.getHours();
    if (newDate.getMinutes() >= 30) {
      hour += 1;
    }
    newDate.setDate(newDate.getDate() + 1);
    if (hour >= coolDownHour && newDate.toDateString() === date.toDateString()) {
      return false;
    }
    return true;
  };

  const isShortTestDriveValid = (
    date: Date,
    slot: "morning" | "evening",
    vehicle: "XEV 9e" | "BE 6"
  ) => {
    if(!checkCoolDownHour(date)){
      return false;
    }
    const count1 = short_test_drive_count(date, vehicle, slot);
    return count1 > 0;
  };

  const isLongTestDriveValid = (date: Date, vehicle: "XEV 9e" | "BE 6") => {
    const count1 = long_test_drive_count(date, vehicle);
    return count1 > 0;
  };

  const filteredData = (
    date: Date,
    vehicle: "XEV 9e" | "BE 6",
    isMultiDay: boolean,
    timeOfDay?: "morning" | "evening"
  ) => {
    const transformedSlots = data.flatMap((product) =>
      product.productName === vehicle && isMultiDay === product.isMultiDay
        ? product.slots
            .filter(
              (slot) =>
                (timeOfDay === "morning"
                  ? new Date(slot.start).getHours() < 12
                  : timeOfDay === "evening"
                    ? new Date(slot.start).getHours() >= 12
                    : true) &&
                new Date(slot.start).toDateString() === date.toDateString() &&
                slot.type === selectedTab
            ) // Only morning slots
            .map((slot) => ({
              ...slot,
              dateKey: new Date(slot.start).toISOString().split("T")[0],
              timeKey: new Date(slot.start).toISOString().split("T")[1],
              startDate: new Date(slot.start),
              productId: product.productId,
              productExperienceId: product.productExperienceId,
              productName: product.experienceName,
              isMultiDay: product.isMultiDay,
            }))
        : []
    );
    return transformedSlots;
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
            <h3>
              Experience the eSUVs at the location and time of your choice -
              During weekends or even during your daily drive to work.
            </h3>
          </div>

          {/* <div className={styles.buttons}>
            {availableTabs.map((tab) => (
              <div
                key={tab}
                className={styles.button}
                onClick={() => setSelectedTab(tab)}
                style={{
                  backgroundColor:
                    selectedTab === tab ? "#FFFFFF4D" : "#323E48",
                  color: selectedTab === tab ? "#FFFFFF" : "#ACBAC5",
                  fontWeight: selectedTab === tab ? "600" : "600",
                  borderRadius: selectedTab === tab ? "10px" : "0px",
                  gap: "6px",
                  cursor: "pointer",
                  width: tab === "multi-day" ? "55%" : "45%",
                }}
              >
                <div>{tab === "multi-day" ? "Long Drive (Unaided)" : "Short Drive (Aided)"}</div>
                <div
                  style={{ fontSize: "12px", fontWeight: "300", marginTop: "" }}
                >
                  {tab === "multi-day"
                    ? "Keep the eSUVs for 2 days"
                    : "Drive upto 2 hours"}
                </div>
              </div>
            ))}
          </div> */}
          <div className={styles.avlaibleCarsContainer}>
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
              <div style={{ position: "relative" }}>
                <MonthSelector
                  onMonthChange={(start, end) => {
                    // console.log("start", start, "end", end);
                    // console.log("start", start);
                    const newDate = new Date(start);
                    setSelectedDate(newDate);
                    start.setUTCHours(start.getUTCHours() + 5);
                    start.setUTCMinutes(start.getUTCMinutes() + 30);
                    // console.log("selectedDate", start);
                  }}
                />
              </div>
              <div className={styles.moveButtons}>
                {!isLeftArrowDisabled &&
                  selectedDate &&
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

                  if (endDate && date > endDate) return null;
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
                          <div className={`${styles.avlaibleCars}`}>
                            {isVehicleSelected("BE 6") &&
                              (isLoading ? (
                                <div className={styles.shimmerEffect}></div>
                              ) : (
                                <>
                                  <div
                                    className={`${styles.xuv700} ${
                                      !isLongTestDriveValid(date, "BE 6")
                                        ? styles.disableSlot
                                        : ""
                                    }
                                    ${
                                      selectedSlotsArray.filter(
                                        (slot) =>
                                          slot.productName === "BE 6" &&
                                          new Date(
                                            slot.start
                                          ).toDateString() ===
                                            date.toDateString()
                                      ).length > 0
                                        ? styles.selected
                                        : ""
                                    }`}
                                    onClick={() => {
                                      if (!isLongTestDriveValid(date, "BE 6")) {
                                        return;
                                      }
                                      const transformedSlots = filteredData(
                                        date,
                                        "BE 6",
                                        true
                                      );
                                      // console.log(
                                      //   "transformedSlots",
                                      //   transformedSlots
                                      // );
                                      handleSlotSelection(
                                        date,
                                        transformedSlots,
                                        data,
                                        selectedTab === "multi-day"
                                          ? true
                                          : false,
                                        undefined,
                                        "BE 6"
                                      );
                                    }}
                                  >
                                    <img
                                      src={be6e_logo.src}
                                      alt="BE 6"
                                      className={styles.image}
                                    />
                                    <div
                                      className={
                                        long_test_drive_count(date, "BE 6") ===
                                        0
                                          ? styles.numberNotAvailable
                                          : styles.number
                                      }
                                    >
                                      {long_test_drive_count(date, "BE 6")}
                                    </div>
                                  </div>
                                </>
                              ))}
                            {isVehicleSelected("XEV 9e") &&
                              (isLoading ? (
                                <div className={styles.shimmerEffect}></div>
                              ) : (
                                <>
                                  <div
                                    className={`${styles.xuv700} ${
                                      !isLongTestDriveValid(date, "XEV 9e")
                                        ? styles.disableSlot
                                        : ""
                                    }
                                    ${
                                      selectedSlotsArray.filter(
                                        (slot) =>
                                          slot.productName === "XEV 9e" &&
                                          new Date(
                                            slot.start
                                          ).toDateString() ===
                                            date.toDateString()
                                      ).length > 0
                                        ? styles.selected
                                        : ""
                                    }`}
                                    onClick={() => {
                                      if (
                                        !isLongTestDriveValid(date, "XEV 9e")
                                      ) {
                                        return;
                                      }
                                      const transformedSlots = filteredData(
                                        date,
                                        "XEV 9e",
                                        true
                                      );
                                      // console.log(
                                      //   "transformedSlots",
                                      //   transformedSlots
                                      // );
                                      handleSlotSelection(
                                        date,
                                        transformedSlots,
                                        data,
                                        selectedTab === "multi-day"
                                          ? true
                                          : false,
                                        undefined,
                                        "XEV 9e"
                                      );
                                    }}
                                  >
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
                                </>
                              ))}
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
                              <div
                                className={
                                  styles.desktop + " " + styles.noShowDesktop
                                }
                              >
                                {index === 0 ? "First Half" : ""}
                              </div>
                            </div>
                            <div className={`${styles.avlaibleCars}`}>
                              {isVehicleSelected("BE 6") &&
                                (isLoading ? (
                                  <div className={styles.shimmerEffect}></div>
                                ) : (
                                  <>
                                    {/* morning slot */}

                                    <div
                                      className={`${styles.xuv700} ${
                                        !isShortTestDriveValid(
                                          date,
                                          "morning",
                                          "BE 6"
                                        )
                                          ? styles.disableSlot
                                          : ""
                                      }
                              ${
                                selectedSlotsArray.filter(
                                  (slot) =>
                                    slot.productName === "BE 6" &&
                                    new Date(slot.start).toDateString() ===
                                      date.toDateString() &&
                                    slot.timeOfDay === "morning"
                                ).length > 0
                                  ? styles.selected
                                  : ""
                              }`}
                                      onClick={() => {
                                        if (
                                          !isShortTestDriveValid(
                                            date,
                                            "morning",
                                            "BE 6"
                                          )
                                        ) {
                                          return;
                                        }
                                        const transformedSlots = filteredData(
                                          date,
                                          "BE 6",
                                          false,
                                          "morning"
                                        );
                                        // console.log(
                                        //   "transformedSlots",
                                        //   transformedSlots
                                        // );
                                        handleSlotSelection(
                                          date,
                                          transformedSlots,
                                          data,
                                          selectedTab === "time-slot"
                                            ? false
                                            : true,
                                          "morning",
                                          "BE 6"
                                        );
                                      }}
                                    >
                                      <img
                                        src={be6e_logo.src}
                                        alt="BE 6"
                                        className={styles.image}
                                      />

                                      <div
                                        className={
                                          short_test_drive_count(
                                            date,
                                            "BE 6",
                                            "morning"
                                          ) === 0
                                            ? styles.numberNotAvailable
                                            : styles.number
                                        }
                                      >
                                        {short_test_drive_count(
                                          date,
                                          "BE 6",
                                          "morning"
                                        )}
                                      </div>
                                    </div>
                                  </>
                                ))}
                              {isVehicleSelected("XEV 9e") &&
                                (isLoading ? (
                                  <div className={styles.shimmerEffect}></div>
                                ) : (
                                  <>
                                    <div
                                      className={`${styles.xuv700} ${
                                        !isShortTestDriveValid(
                                          date,
                                          "morning",
                                          "XEV 9e"
                                        )
                                          ? styles.disableSlot
                                          : ""
                                      }
                              ${
                                selectedSlotsArray.filter(
                                  (slot) =>
                                    slot.productName === "XEV 9e" &&
                                    new Date(slot.start).toDateString() ===
                                      date.toDateString() &&
                                    slot.timeOfDay === "morning"
                                ).length > 0
                                  ? styles.selected
                                  : ""
                              }`}
                                      onClick={() => {
                                        if (
                                          !isShortTestDriveValid(
                                            date,
                                            "morning",
                                            "XEV 9e"
                                          )
                                        ) {
                                          return;
                                        }
                                        const transformedSlots = filteredData(
                                          date,
                                          "XEV 9e",
                                          false,
                                          "morning"
                                        );
                                        // console.log(
                                        //   "transformedSlots",
                                        //   transformedSlots
                                        // );
                                        handleSlotSelection(
                                          date,
                                          transformedSlots,
                                          data,
                                          selectedTab === "time-slot"
                                            ? false
                                            : true,
                                          "morning",
                                          "XEV 9e"
                                        );
                                      }}
                                    >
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
                                  </>
                                ))}
                            </div>
                            <div
                              className={styles.slotType}
                              style={{
                                height: "20px",
                                position: "sticky",
                              }}
                            >
                              <div
                                className={
                                  styles.desktop + " " + styles.noShowDesktop
                                }
                              >
                                {index === 0 ? "Second Half" : ""}
                              </div>
                            </div>
                            <div
                              className={`${styles.avlaibleCars}
                            `}
                            >
                              {/* evening slot */}
                              {isVehicleSelected("BE 6") && (
                                <>
                                  {isLoading ? (
                                    <div className={styles.shimmerEffect}></div>
                                  ) : (
                                    <div
                                      className={`${styles.xuv700} ${
                                        !isShortTestDriveValid(
                                          date,
                                          "evening",
                                          "BE 6"
                                        )
                                          ? styles.disableSlot
                                          : ""
                                      }
                                ${
                                  selectedSlotsArray.filter(
                                    (slot) =>
                                      slot.productName === "BE 6" &&
                                      new Date(slot.start).toDateString() ===
                                        date.toDateString() &&
                                      slot.timeOfDay === "evening"
                                  ).length > 0
                                    ? styles.selected
                                    : ""
                                }`}
                                      onClick={() => {
                                        if (
                                          !isShortTestDriveValid(
                                            date,
                                            "evening",
                                            "BE 6"
                                          )
                                        ) {
                                          return;
                                        }
                                        const transformedSlots = filteredData(
                                          date,
                                          "BE 6",
                                          false,
                                          "evening"
                                        );
                                        // console.log(
                                        //   "transformedSlots",
                                        //   transformedSlots
                                        // );
                                        handleSlotSelection(
                                          date,
                                          transformedSlots,
                                          data,
                                          selectedTab === "time-slot"
                                            ? false
                                            : true,
                                          "evening",
                                          "BE 6"
                                        );
                                      }}
                                    >
                                      <img
                                        src={be6e_logo.src}
                                        alt="BE 6"
                                        className={styles.image}
                                      />

                                      <div
                                        className={
                                          short_test_drive_count(
                                            date,
                                            "BE 6",
                                            "evening"
                                          ) === 0
                                            ? styles.numberNotAvailable
                                            : styles.number
                                        }
                                      >
                                        {short_test_drive_count(
                                          date,
                                          "BE 6",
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
                                    <div
                                      className={`${styles.xuv700} ${
                                        !isShortTestDriveValid(
                                          date,
                                          "evening",
                                          "XEV 9e"
                                        )
                                          ? styles.disableSlot
                                          : ""
                                      }
                                ${
                                  selectedSlotsArray.filter(
                                    (slot) =>
                                      slot.productName === "XEV 9e" &&
                                      new Date(slot.start).toDateString() ===
                                        date.toDateString() &&
                                      slot.timeOfDay === "evening"
                                  ).length > 0
                                    ? styles.selected
                                    : ""
                                }`}
                                      onClick={() => {
                                        if (
                                          !isShortTestDriveValid(
                                            date,
                                            "evening",
                                            "XEV 9e"
                                          )
                                        ) {
                                          return;
                                        }
                                        const transformedSlots = filteredData(
                                          date,
                                          "XEV 9e",
                                          false,
                                          "evening"
                                        );
                                        // console.log(
                                        //   "transformedSlots",
                                        //   transformedSlots
                                        // );
                                        handleSlotSelection(
                                          date,
                                          transformedSlots,
                                          data,
                                          selectedTab === "time-slot"
                                            ? false
                                            : true,
                                          "evening",
                                          "XEV 9e"
                                        );
                                      }}
                                    >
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
