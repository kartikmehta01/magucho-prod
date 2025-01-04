"use client";

import { useState, useEffect, useRef } from "react";
import { IoIosArrowDown } from "react-icons/io";
import styles from "./MonthSelector.module.css";

export const MonthSelector = ({
  onMonthChange,
}: {
  onMonthChange: (start: Date, end: Date) => void;
}) => {
  const [uniqueMonths, setUniqueMonths] = useState<string[]>([]);
  const [selectedMonth, setSelectedMonth] = useState<string>("");
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (uniqueMonths.length > 0) {
      setSelectedMonth(uniqueMonths[0]); // Default to first month
      updateDatesForMonth(uniqueMonths[0]);
    }
  }, [uniqueMonths]);


  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };

    console.log("dropdownOpen", dropdownOpen);
    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen]);

    
  useEffect(() => {
    const today = new Date();
    const minDate = new Date(2024, 11, 10); // 8 Dec 2024
    const startDate = today > minDate ? today : minDate;
    const endDate = new Date(2025, 2, 31); // 31 Mar 2025
    const months: string[] = [];
    const current = new Date(startDate);
    current.setDate(1);

    while (current <= endDate) {
      months.push(
        current.toLocaleString("en-US", { month: "long", year: "numeric" })
      );
      current.setMonth(current.getMonth() + 1);
    }

    setUniqueMonths(months);
  }, []);

  const updateDatesForMonth = (month: string) => {
    const today = new Date();
    today.setDate(today.getDate() + 1);
    let start: Date;
    let end: Date;
    if (month.includes("December 2024")) {
      const minDate = new Date(2024, 11, 10); // 8 Dec 2024
      start = today > minDate ? today : minDate; // max(today, 8 Dec)
      end = new Date(2024, 11, 31); // 31 Dec 2024
    } else if (month.includes("January 2025")) {
      const minDate = new Date(2025, 0, 1); // 1 Jan 2025
      start = today > minDate ? today : minDate; // max(today, 1 Jan)
      end = new Date(2025, 0, 31); // 31 Jan 2025
    } else if (month.includes("February 2025")) {
      const minDate = new Date(2025, 1, 1); // 1 Feb 2025
      start = today > minDate ? today : minDate; // max(today, 1 Feb)
      end = new Date(2025, 1, 28); // 28 Feb 2025
    } else if (month.includes("March 2025")) {
      const minDate = new Date(2025, 2, 1); // 1 Mar 2025
      start = today > minDate ? today : minDate; // max(today, 1 Mar)
      end = new Date(2025, 2, 31); // 31 Mar 2025
    } else {
      start = today;
      end = today;
    }

    onMonthChange(start, end);
  };

  const handleMonthChange = (month: string) => {
    setSelectedMonth(month);
    updateDatesForMonth(month);
    setDropdownOpen(false);  
  };

  return (
    <div className={styles.monthSelector} style={{position: "relative"}} ref={ref} onClick={() => setDropdownOpen(!dropdownOpen)}>
      <div className={styles.monthSelectorOption} >
        <div>{selectedMonth}</div>
      </div>
      {dropdownOpen && (
          <div className={styles.dropdownMenu}>
            {uniqueMonths.map((month, index) => (
              <div
                key={index}
                onClick={() => {
                  handleMonthChange(month);
                }}
                className={styles.dropdownItem}
              >
                {month}
            </div>
          ))}
        </div>
      )}
      <IoIosArrowDown style={{ fontSize: "16px"}} />    
    </div>
  );
};
