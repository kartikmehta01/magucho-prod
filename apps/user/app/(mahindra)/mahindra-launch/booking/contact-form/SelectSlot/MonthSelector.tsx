"use client";

import { useState, useEffect } from "react";

export const MonthSelector = ({ onMonthChange }: { onMonthChange: (start: Date, end: Date) => void }) => {
    const [uniqueMonths, setUniqueMonths] = useState<string[]>([]);
    const [selectedMonth, setSelectedMonth] = useState<string>("");
  
    useEffect(() => {
        if (uniqueMonths.length > 0) {
          setSelectedMonth(uniqueMonths[0]); // Default to first month
          updateDatesForMonth(uniqueMonths[0]);
        }
      }, [uniqueMonths]);
    
    useEffect(() => {
      const today = new Date();
      const minDate = new Date(2024, 11, 8); // 8 Dec 2023
      const startDate = today > minDate ? today : minDate;
      const endDate = new Date(2025, 0, 31); // 31 Jan 2024
      const months: string[] = [];
      const current = new Date(startDate);
      current.setDate(1);
  
      while (current <= endDate) {
        months.push(current.toLocaleString("en-US", { month: "long", year: "numeric" }));
        current.setMonth(current.getMonth() + 1);
      }
  
      setUniqueMonths(months);
    }, []);
  
    const updateDatesForMonth = (month: string) => {
      const today = new Date();
      let start: Date;
      let end: Date;
      if (month.includes("December 2024")) {
        const minDate = new Date(2024, 11, 7); // 8 Dec 2024
        start = today > minDate ? today : minDate; // max(today, 8 Dec)
        end = new Date(2024, 11, 31); // 31 Dec 2024
      } else if (month.includes("January 2025")) {
        const minDate = new Date(2025, 0, 1); // 1 Jan 2025
        start = today > minDate ? today : minDate; // max(today, 1 Jan)
        end = new Date(2025, 0, 31); // 31 Jan 2025
      } else {
        start = today;
        end = today;
      }
  
      onMonthChange(start, end);
    };
  
    const handleMonthChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
      const selected = event.target.value;
      setSelectedMonth(selected);
      updateDatesForMonth(selected);
    };
  
    return (
      <div>
        <label htmlFor="month-select">Select Month:</label>
        <select id="month-select" value={selectedMonth} onChange={handleMonthChange}>
          {uniqueMonths.map((month, index) => (
            <option key={index} value={month}>
              {month}
            </option>
          ))}
        </select>
      </div>
    );
  };