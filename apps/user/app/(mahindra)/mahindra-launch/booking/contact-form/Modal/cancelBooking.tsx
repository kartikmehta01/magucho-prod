import React, { useState } from "react";
import styles from "./cancel.module.scss";
import { IoClose } from "react-icons/io5";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";

const CancelBookingModal = ({
  isModalOpen,
  setIsModalOpen,
  bookingNumber,
}: {
  isModalOpen: boolean;
  setIsModalOpen: (value: boolean) => void;
  bookingNumber: string;
}) => {
  const [selectedReason, setSelectedReason] = useState("");
  const [error, setError] = useState("");

  const reasonsList = [
    "Travelling on the day",
    "Have conflicting appointments",
    "Not interested anymore",
    "Booked accidentally"
  ];

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleReasonChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError("");
    setSelectedReason(e.target.value);
  };

  const handleModalClick = () => {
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
          throw new Error(errorData.message || "Network response was not ok");
        }
        const data = await response.json();
        console.log("Cancellation successful:", data);
        localStorage.removeItem("bookingNumber");
        closeModal();
      } catch (error) {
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
        <div className={styles.modalOverlay} onClick={handleModalClick}>
          <div className={styles.modalContent}>
            <div className={styles.modalHeader}>
              <button onClick={closeModal} className={styles.closeButton}>
                <IoClose size={24} />
              </button>
            </div>
            <div className={styles.modalBody}>
              <h1>Please selection the reason for cancellation</h1>
              <div className={styles.radioContainer}>
                {reasonsList.map((reason) => (
                  <label key={reason} className={styles.radioLabel}>
                    <input
                      type="radio"
                      name="cancelReason"
                      value={reason}
                      checked={selectedReason === reason}
                      onChange={handleReasonChange}
                      className={styles.input}
                    />
                    {reason}
                  </label>
                ))}
              </div>

              <div className="">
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
