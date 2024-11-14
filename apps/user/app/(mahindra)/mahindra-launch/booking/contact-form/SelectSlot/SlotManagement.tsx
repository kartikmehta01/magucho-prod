// import React, { useState, useEffect } from 'react';
// import { ProductExperience, TabDataGroup, SlotInfo, ProductSlots, ProductTimeSlots, DaySchedule, ScheduleResponse } from './schedule.model';
// import styles from './AvailableCars.module.scss';
// import xuv from '../../../../../../assets/Xuv_icon2.png';
// import be05 from '../../../../../../assets/be05_icon2.png';
// import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
// import { TabSelector } from './components/TabSelector';

// export const SlotManagement = ({ onNext, onPrev }: { onNext: any; onPrev: any }) => {
//     // State definitions
//     // when user lands on the page, the current date range is set to the next 5 days
//     const [currentDateRange, setCurrentDateRange] = useState<{ start: Date, end: Date }>({ start: new Date(), end: new Date(new Date().setDate(new Date().getDate() + 5)) });

//     // loading state
//     const [isLoading, setIsLoading] = useState<boolean>(false);
//     const [error, setError] = useState<string>("");
//     const [errorMessage, setErrorMessage] = useState<string>("");

//     // data state
//     const [data, setData] = useState<ProductExperience[]>([]);

//     const [collectedData, setCollectedData] = useState<{
//         pincode: string,
//         campainCode: string,
//         productIdAndQuantity: {
//             productId: string,
//             quantity: number
//         }[],
//     }>({
//         pincode: "",
//         campainCode: "",
//         productIdAndQuantity: []
//     });

//     // processed data state
//     const [tabData, setTabData] = useState<TabDataGroup[]>([]);
//     const [availableTabs, setAvailableTabs] = useState<("multi-day" | "time-slot")[]>([]);

//     // UI state
//     const [selectedTab, setSelectedTab] = useState<"multi-day" | "time-slot">("time-slot");
//     const [selectedSlots, setSelectedSlots] = useState<{
//         productExperienceId: string;
//         quantity: number;
//         scheduleId: string;
//         slotId: string;
//         start: Date;
//         end: Date;
//     }[]>([]);

//     // fetching the available slots for the 
//     const fetchAvailableSlots = async (
//         pincode: string,
//         startDate: Date,
//         endDate: Date,
//         productIds: string[],
//         campainCode: string
//     ) => {
//         try {
//             setIsLoading(true);
//             const response = await fetch(
//                 `${process.env.NEXT_PUBLIC_API_BASE_URL}/product-experiences/products/available-slots?pincode=${pincode}&campaignCode=${campainCode}&startDate=${startDate.toISOString().split("T")[0]}&endDate=${endDate.toISOString().split("T")[0]}`,
//                 {
//                     method: "POST",
//                     headers: {
//                         "Content-Type": "application/json",
//                     },
//                     body: JSON.stringify({
//                         productIds: productIds, // Use dynamic productIds
//                     }),
//                 }
//             );

//             if (!response.ok) {
//                 throw new Error("Failed to fetch available slots");
//             }

//             const data: ScheduleResponse = await response.json();
//             return data.data;
//         } catch (error) {
//             console.error("Error fetching available slots:", error);
//             setError("Failed to fetch available slots");
//             return null;
//         } finally {
//             setIsLoading(false);
//         }
//     };


//     useEffect(() => {
//         setCurrentDateRange({ start: new Date(), end: new Date(new Date().setDate(new Date().getDate() + 5)) });
//         const FormData = typeof window !== "undefined" ? localStorage.getItem("FormData") : null;
//         const parsedFormData = FormData ? JSON.parse(FormData) : null;
//         const selectedVehicles = typeof window !== "undefined" ? localStorage.getItem("selectedVehicles") : null;
//         const parsedSelectedVehicles = selectedVehicles ? JSON.parse(selectedVehicles) : null;
//         const productIds = parsedSelectedVehicles.map((vehicle: any) => vehicle.id);

//         const campainCode = typeof window !== "undefined" ? localStorage.getItem("campainCode") : null;
//         const pincode = parsedFormData.pincode;

//         setCollectedData({
//             pincode: pincode,
//             campainCode: campainCode ? campainCode : "",
//             productIdAndQuantity: parsedSelectedVehicles.map((vehicle: any) => ({
//                 productId: vehicle.id,
//                 quantity: vehicle.quantity
//             }))
//         });

//         fetchAvailableSlots(pincode, currentDateRange.start, currentDateRange.end, productIds, campainCode ? campainCode : "").then((response) => {
//             if (response) {
//                 setData(response);
//             }
//         });
//     }, []);

//     useEffect(() => {
//         console.log(currentDateRange);
//         fetchAvailableSlots(collectedData.pincode, currentDateRange.start, currentDateRange.end, collectedData.productIdAndQuantity.map((product) => product.productId), collectedData.campainCode).then((response) => {
//             if (response) {
//                 setData(response);
//             }
//         });
//     }, [currentDateRange]);

//     useEffect(() => {
//         const processedData = processSlots(data);
//         setTabData(processedData);
//         setAvailableTabs(processedData.map((d) => d.slotType));
//     }, [data]);


//     //processing the slots
//     const processSlots = (slotsData: ProductExperience[]): TabDataGroup[] => {
//         const slotsByType: Record<"multi-day" | "time-slot", SlotInfo[]> = {
//             "multi-day": [],
//             "time-slot": [],
//         };

//         // Group slots by type and date
//         slotsData.forEach((experience) => {
//             const slotType = experience.isMultiDay ? "multi-day" : "time-slot";

//             experience.slots.forEach((slot) => {
//                 const startDate = new Date(slot.start);
//                 const dateKey = startDate.toISOString().split("T")[0];
//                 const timeKey = startDate.toISOString().split("T")[1];

//                 const slotInfo: SlotInfo = {
//                     ...slot,
//                     dateKey,
//                     timeKey,
//                     startDate,
//                     productExperienceId: experience.productExperienceId,
//                     productId: experience.productId,
//                     productName: experience.experienceName,
//                 };

//                 slotsByType[slotType].push(slotInfo);
//             });
//         });

//         // Group slots by date for each type
//         const groupedData: TabDataGroup[] = Object.entries(slotsByType).map(
//             ([slotType, slots]) => {
//                 // Group by date
//                 const byDate = slots.reduce<Record<string, DaySchedule>>(
//                     (acc, slot) => {
//                         const dateKey = slot.dateKey;
//                         if (!acc[dateKey]) {
//                             acc[dateKey] = {
//                                 date: slot.startDate,
//                                 products: {},
//                             };
//                         }

//                         if (slotType === "time-slot") {
//                             // Initialize product time slots if not exists
//                             if (!acc[dateKey].products[slot.productName]) {
//                                 (acc[dateKey].products as ProductTimeSlots)[slot.productName] =
//                                 {
//                                     morning: [],
//                                     evening: [],
//                                 };
//                             }

//                             // Get hour to determine if morning or evening
//                             const hour = new Date(slot.start).getHours();
//                             const timeSlots = acc[dateKey].products as ProductTimeSlots;

//                             // Consider slots before 12:00 as morning slots
//                             if (hour < 12) {
//                                 timeSlots[slot.productName].morning.push(slot);
//                             } else {
//                                 timeSlots[slot.productName].evening.push(slot);
//                             }
//                         } else {
//                             // For multi-day, keep the existing logic
//                             (acc[dateKey].products as ProductSlots)[slot.productName] = slot;
//                         }

//                         return acc;
//                     },
//                     {}
//                 );

//                 return {
//                     slotType: slotType as "multi-day" | "time-slot",
//                     slots: Object.values(byDate),
//                 };
//             }
//         );

//         return groupedData;
//     };


//     // useEffect(() => {
//     //     const getSlots = async () => {
//     //         const slotsData = await fetchAvailableSlots();
//     //         if (slotsData) {
//     //             setData(slotsData);
//     //             const processedData = processSlots(slotsData);
//     //             setTabData(processedData);
//     //             setAvailableTabs(processedData.map((d) => d.slotType));
//     //             console.log("Processed slots data:", processedData);
//     //         }
//     //     };

//     //     getSlots();
//     // }, [startDate, endDate]);


//     const handleSlotConfirmation = (
//         startDate: Date,
//         endDate: Date,
//         slots: SlotInfo[]
//     ) => {
//         console.log(startDate, endDate, slots);
//         const selectedSlot = slots.map((slot) => ({
//                 productExperienceId: slot.productExperienceId,
//                 quantity: Math.min(slot.availableCount, collectedData.productIdAndQuantity.find((product) => product.productId === slot.productId)?.quantity || 0),
//                 scheduleId: slot.scheduleId,
//                 slotId: slot.slotId,
//                 start: startDate,
//                 end: endDate
//             }))
//         setSelectedSlots(selectedSlot);
//         localStorage.setItem("selectedSlots", JSON.stringify(selectedSlot));
//         console.log(selectedSlot);
//     }


//     // // handlers
//     // const handleSlotSelection = (
//     //     date: Date,
//     //     slots: SlotInfo[],
//     //     products: ProductExperience[]
//     // ) => {
//     //     setSelectedSlots((prev) => {
//     //         const dateKey = date.toISOString().split("T")[0];
//     //         const newSlots = { ...prev };
//     //         const key = `${dateKey}`;

//     //         if (newSlots[key]) {
//     //             // If slot is already selected, unselect it
//     //             delete newSlots[key];
//     //         } else {
//     //             // Add new slot selections for both vehicles
//     //             products.forEach((product) => {
//     //                 const productSlot = slots.find(
//     //                     (slot) =>
//     //                         slot.productId === product.productId &&
//     //                         new Date(slot.start).toISOString().split("T")[0] === dateKey
//     //                 );

//     //                 if (productSlot) {
//     //                     newSlots[`${product.productId}-${dateKey}`] = {
//     //                         productExperienceId: product.productExperienceId,
//     //                         quantity: Math.min(
//     //                             productSlot.availableCount,
//     //                             parsedFormData.quantity
//     //                         ),
//     //                         scheduleId: productSlot.scheduleId,
//     //                         slotId: productSlot.slotId,
//     //                         start: new Date(productSlot.start).toISOString(),
//     //                         end: new Date(productSlot.end).toISOString(),
//     //                     };
//     //                 }
//     //             });
//     //         }

//     //         localStorage.setItem(
//     //             "selectedSlots",
//     //             JSON.stringify(Object.values(newSlots))
//     //         );
//     //         return newSlots;
//     //     });
//     // };
//     // const displayData = processSlots(data).filter(
//     //     (group) => group.slotType === selectedTab
//     // );

//     // //display the car avalaiblity for short test drive
//     // const short_test_drive_count = (
//     //     date: Date,
//     //     name: string,
//     //     slot: "morning" | "evening"
//     // ) => {
//     //     const targetDateString = new Date(date).toISOString().split("T")[0];
//     //     console.log(date);
//     //     const currentDateSlots = displayData[0].slots.find(
//     //         (slot) =>
//     //             new Date(slot.date).toISOString().split("T")[0] === targetDateString
//     //     );
//     //     if (!currentDateSlots) {
//     //         console.error("No slots found for the given date.");
//     //         return 0;
//     //     }
//     //     const be05Slots =
//     //         name === "XUV.e9"
//     //             ? currentDateSlots?.products["XUV.e9 Test Drive Experience (3 Hours)"]
//     //             : currentDateSlots?.products["BE.05 Test Drive Experience (3 Hours)"];
//     //     if (!be05Slots) {
//     //         console.error(`No slots found for ${name}`);
//     //         return 0;
//     //     }
//     //     const selectedSlotArray = be05Slots[slot];
//     //     if (!selectedSlotArray || selectedSlotArray.length === 0) {
//     //         console.error(`No ${slot} slots available for ${name}`);
//     //         return 0;
//     //     }
//     //     return selectedSlotArray[0].availableCount;
//     // };

//     // //display the car avalaiblity for long test drive
//     // const long_test_drive_count = (date: Date, name: string) => {
//     //     const currentDateSlots = displayData[0].slots.find(
//     //         (slot) => new Date(slot.date).toDateString() === date.toDateString()
//     //     );
//     //     console.log(currentDateSlots);
//     //     if (!currentDateSlots) {
//     //         console.error("No slots found for the given date.");
//     //         return 0;
//     //     }
//     //     const vehical =
//     //         name === "XUV.e9"
//     //             ? currentDateSlots?.products[
//     //             "XUV.e9 Extended Test Drive Experience (2 Days)"
//     //             ]
//     //             : currentDateSlots?.products[
//     //             "BE.05 Extended Test Drive Experience (2 Days)"
//     //             ];
//     //     console.log(vehical);

//     //     if (!vehical) {
//     //         console.error(`No slots found for ${name}`);
//     //         return 0;
//     //     }
//     //     return vehical.availableCount;
//     // };

//     // return {
//     //     currentDateRange,
//     //     setCurrentDateRange,
//     //     data,
//     //     isLoading,
//     //     error,
//     //     selectedTab,
//     //     setSelectedTab,
//     //     availableTabs,
//     //     selectedSlots,
//     //     handleSlotConfirmation,
//     //     tabData,
//     // };

//     const renderWeeklyView = (
//       index: number
//     ) => {
//       const baseDate = currentDateRange.start || new Date();
//       const date = new Date(baseDate);
//       date.setDate(baseDate.getDate() + index);
//       const dayNum = date.getDate();
//       const dayName = date.toLocaleString("en-US", {
//         weekday: "short",
//       });
//       const relevantSlots = tabData.find((tab) => tab.slotType === selectedTab)?.slots;
//       return (<div
//         key={index}
//         style={{
//           display: "flex",
//           flexDirection: "column",
//           alignItems: "center",
//         }}
//         > 
//           <div
//           className={styles.day}
//         >
//           <div>{dayNum}</div>
//           <div>{dayName}</div>
//         </div>

//         {selectedTab === "multi-day" ? longTestRideTabColumn(baseDate, relevantSlots || []) : shortTestRideTabColumn(baseDate, relevantSlots || [])}
//       </div>)
//     }

//     const longTestRideTabColumn = (
//             date: Date,
//             slots: DaySchedule[]
//     ) => {
//         const dateKey = date.toISOString().split('T')[0];
//         const isSelected = selectedSlots.some(slot => 
//             new Date(slot.start).toISOString().split('T')[0] === dateKey
//         );
        
//         const currentDaySlots = slots.find(slot => 
//             new Date(slot.date).toISOString().split('T')[0] === dateKey
//         );

//         const getBE05Count = () => {
//             const be05Slots = currentDaySlots?.products["BE.05 Extended Test Drive Experience (2 Days)"];
//             return be05Slots && 'availableCount' in be05Slots ? be05Slots.availableCount : 0;
//         };

//         const getXUVCount = () => {
//             const xuvSlots = currentDaySlots?.products["XUV.e9 Extended Test Drive Experience (2 Days)"];
//             return xuvSlots && 'availableCount' in xuvSlots ? xuvSlots.availableCount : 0;
//         };

//         return (
//             <div
//                 className={`${styles.avlaibleCars} ${isSelected ? styles.selected : ''}`}
//                 onClick={() => {
//                     const relevantSlots = slots
//                         .find(s => new Date(s.date).toISOString().split('T')[0] === dateKey)
//                         ?.products;
                    
//                     if (relevantSlots) {
//                         const slotInfos = Object.values(relevantSlots)
//                             .filter((slot): slot is SlotInfo => 'slotId' in slot);
//                         handleSlotConfirmation(date, date, slotInfos);
//                     }
//                 }}
//             >
//                 <div className={styles.xuv700}>
//                     <img
//                         src={be05.src}
//                         alt="BE.05"
//                         className={styles.image}
//                     />
//                     <div className={styles.carTitle}>BE.05</div>
//                     <div className={styles.number}>
//                         {getBE05Count()}
//                     </div>
//                 </div>
//                 <div className={styles.xuv700}>
//                     <img
//                         src={xuv.src}
//                         alt="XUV.e9"
//                         className={styles.image}
//                     />
//                     <div className={styles.carTitle}>XUV.e9</div>
//                     <div className={styles.number}>
//                         {getXUVCount()}
//                     </div>
//                 </div>
//             </div>
//         );
//     };

//     const shortTestRideTabColumn = (
//         date: Date,
//         slots: DaySchedule[]
//     ) => {
//         const dateKey = date.toISOString().split('T')[0];
//         console.log(dateKey);
//         const isSelected = selectedSlots.some(slot => 
//             new Date(slot.start).toISOString().split('T')[0] === dateKey
//         );
        
//         const currentDaySlots = slots.find(slot => 
//             new Date(slot.date).toISOString().split('T')[0] === dateKey
//         );

//         const getSlotCount = (vehicleName: string, period: 'morning' | 'evening') => {
//             const productSlots = currentDaySlots?.products as ProductTimeSlots;
//             console.log(productSlots);
//             const vehicleKey = `${vehicleName} Test Drive Experience (3 Hours)`;
//             return productSlots?.[vehicleKey]?.[period]?.length 
//                 ? productSlots[vehicleKey][period][0].availableCount 
//                 : 0;
//         };

//         return (
//             <>
//                 <div className={`${styles.avlaibleCars} ${isSelected ? styles.selected : ''}`}>
//                     {getSlotCount("BE.05", "morning")}
//                 </div>
//                 <div className={`${styles.avlaibleCars} ${isSelected ? styles.selected : ''}`}>
//                     {getSlotCount("BE.05", "evening")}
//                 </div>
//             </>
//         );
//     };

//     return (
//         <div className={styles.mainDiv}>
//         <div className={styles.container}>
//           {/* back button */}
//           <div className={styles.backButton} onClick={onPrev}>
//             <IoIosArrowBack />
//           </div>
//           {
//             <>
//               <div className={styles.title}>
//                 <h1>Select date & time slot</h1>
//               </div>
  
//               <TabSelector 
//                 availableTabs={availableTabs}
//                 selectedTab={selectedTab}
//                 onTabSelect={setSelectedTab}
//               />
  
//               <div className={styles.avlaibleCarsContainer}>
//                 <div className={styles.dates}>
//                   <h1 style={{ fontSize: "20px" }}>
//                     {currentDateRange.start
//                       ? currentDateRange.start.toLocaleString("en-US", {
//                           month: "long",
//                           year: "numeric",
//                         })
//                       : new Date().toLocaleString("en-US", {
//                           month: "long",
//                           year: "numeric",
//                         })}
//                   </h1>
  
//                   <div className={styles.moveButtons}>
//                     <div
//                       className={styles.backButton}
//                       onClick={() => {
//                         const newDate = currentDateRange.start
//                           ? new Date(currentDateRange.start)
//                           : new Date();
//                         newDate.setDate(newDate.getDate() - 6);
//                         console.log("Previous date:", newDate);
//                         setCurrentDateRange({ start: newDate, end: currentDateRange.start });
//                       }}
//                     >
//                       <IoIosArrowBack />
//                     </div>
//                     <div
//                       className={styles.backButton}
//                       onClick={() => {
//                         const newDate = currentDateRange.start
//                           ? new Date(currentDateRange.start)
//                           : new Date();
//                         newDate.setDate(newDate.getDate() + 6);
//                         console.log("Next date:", newDate);
//                         setCurrentDateRange({ start: currentDateRange.start, end: newDate });
//                       }}
//                     >
//                       <IoIosArrowForward />
//                     </div>
//                   </div>
//                 </div>
  
//                 <div className={styles.daysOfWeek}>
//                   {[...Array(6)].map((_, index) => renderWeeklyView(index))}
//                 </div>
//               </div>
//             </>
//           }
//           {
//             // other error message
//             errorMessage !== "" && (
//               <div className={styles.error}>{errorMessage}</div>
//             )
//           }
//           {errorMessage === "" && <div style={{ height: "1rem" }}></div>}
  
//           <div className={styles.nextButton} onClick={onNext}>
//             <h1 style={{ marginTop: "0.5rem" }}>Next</h1>
//             <IoIosArrowForward />
//           </div>
//         </div>
//       </div>
//     );
// };
