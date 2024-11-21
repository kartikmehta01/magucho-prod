import React, { useState } from "react";
import styles from "./cancel.module.scss";
import { IoClose } from "react-icons/io5";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";

const CancelBookingModal = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedReason, setSelectedReason] = useState("");

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleReasonChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedReason(e.target.value);
  };

  const handleModalClick = () => {
    setSelectedReason("");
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
              <h1>Please select the reason for cancellation</h1>
              <div className={styles.radioContainer}>
                <label className={styles.radioLabel}>
                  <input
                    type="radio"
                    name="cancelReason"
                    value="Going Out of station"
                    checked={selectedReason === "Going Out of station"}
                    onChange={handleReasonChange}
                    className={styles.input}
                  />
                  Going Out of station
                </label>
                <label className={styles.radioLabel}>
                  <input
                    type="radio"
                    name="cancelReason"
                    value="Not interested anymore"
                    checked={selectedReason === "Not interested anymore"}
                    onChange={handleReasonChange}
                    className={styles.input}
                  />
                  Not interested anymore
                </label>
                <label className={styles.radioLabel}>
                  <input
                    type="radio"
                    name="cancelReason"
                    value="Have other engagements"
                    checked={selectedReason === "Have other engagements"}
                    onChange={handleReasonChange}
                    className={styles.input}
                  />
                  Have other engagements
                </label>
                <label className={styles.radioLabel}>
                  <input
                    type="radio"
                    name="cancelReason"
                    value="Booked accidentally"
                    checked={selectedReason === "Booked accidentally"}
                    onChange={handleReasonChange}
                    className={styles.input}
                  />
                  Booked accidentally
                </label>
              </div>

              <div className={styles.submitButton}>
                Confirm <IoIosArrowForward />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CancelBookingModal;
