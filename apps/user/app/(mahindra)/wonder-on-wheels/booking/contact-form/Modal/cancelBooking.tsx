import React, { useEffect, useRef, useState } from "react";
import styles from "./cancel.module.scss";
import { IoClose } from "react-icons/io5";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import { useRouter } from "next/navigation";

const CancelBookingModal = ({
  isModalOpen,
  setIsModalOpen,
  bookingNumber,
}: {
  isModalOpen: boolean;
  setIsModalOpen: (value: boolean) => void;
  bookingNumber: string;
}) => {
  const [selectedReason, setSelectedReason] = useState<string>("");
  const [error, setError] = useState("");
  const modalRef = useRef<HTMLDivElement>(null);

  const handleClickOutside = (event: MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
      setIsModalOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);


  const reasonsList = [
    "Travelling on the day",
    "Have conflicting appointments",
    "Not interested anymore",
    "Booked accidentally",
  ];
  const router = useRouter();

  const openModal = () => {
    setIsModalOpen(true);
    setError("");
    setSelectedReason("");
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setError("");
    setSelectedReason("");
  };



  const handleSubmit = async () => {
    if (!selectedReason) {
      setError("Please select a reason for cancellation.");
      return;
    }

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/order/product-experience-booking/cancel`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            bookingNumber,
            reason: selectedReason,
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json(); // Capture error response
        setError(errorData.message || "Network response was not ok");
        throw new Error(errorData.message || "Network response was not ok");
      }
      const data = await response.json();
      console.log("Cancellation successful:", data);
      localStorage.removeItem("bookingNumber");
      window.location.reload();
    } catch (error: any) {  
      console.error("Error cancelling booking:", error);
    }
  };

  return (
    <div>
      {/* <div onClick={openModal} className={styles.openButton}>
        Cancel
        <IoIosArrowForward />
      </div> */}

      {isModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent} ref={modalRef}>
            <div className={styles.modalHeader}>
              <button onClick={closeModal} className={styles.closeButton}>
                <IoClose size={24} />
              </button>
            </div>
            <div className={styles.modalBody}>
              <h1>Please selection the reason for cancellation</h1>
              <div className={styles.radioContainer}>
                {reasonsList.map((reason) => (
                  <div
                    key={reason}
                    className={styles.radioLabel}
                    onClick={() => {
                      console.log(reason);
                      setError("");
                      setSelectedReason(reason);
                    }}
                  >
                    <div
                      style={{
                        width: "15px",
                        height: "15px",
                        backgroundColor:
                          selectedReason === reason ? "white" : "transparent",
                        borderRadius: "50%",
                        border: "1px solid white",
                      }}
                    ></div>
                    <div className={styles.reason}>{reason}</div>
                  </div>
                ))}
              </div>

              <div className="" style={{display: "flex", flexDirection: "column", gap: "5px"}} >
                <div className={styles.error}>{error}</div>
                <div
                  className={styles.submitButton}
                  onClick={() => {
                    if (selectedReason === "") {
                      setError("Please select a reason");
                    }
                    handleSubmit();
                  }}
                >
                  Confirm <IoIosArrowForward />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CancelBookingModal;
