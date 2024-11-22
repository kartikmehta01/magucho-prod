import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import styles from "./TopCorner.module.scss";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import carIcon from "../../../../../assets/car.png";
import { MdCall } from "react-icons/md";

interface CustomButtonProps {
  text: string;
  onClick?: () => void;
  isLoading?: boolean; // Add a loading state prop
  type?: "button" | "submit" | "reset" | undefined;
  validation?: boolean;
  validationMessage?: string;
  bookingNumber?: string | null;
  callIcon?: boolean;
}

const TopCornerButton: React.FC<CustomButtonProps> = ({
  text,
  onClick,
  isLoading = false,
  type,
  validation,
  validationMessage,
  bookingNumber,
  callIcon,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!validation) {
      setError("");
    }
  }, [validation]);

  return (
    <div className={styles.mainContainer}>
      {error && <div className={styles.error}>{error}</div>}
      <div
        className={styles.buttonContainer}
        onClick={() => {
          onClick?.();
          if (validation) {
            setError(validationMessage || "");
          }
        }}
      >
        <button
          className={styles.button}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          aria-label={`${text} button`}
          disabled={isLoading} // Disable button when loading
          type={type}
        >
          <div className={styles.buttonBackground} />
          <motion.div
            className={styles.buttonBackgroundRed}
            initial={{ opacity: 0, y: "-100%" }}
            animate={{
              opacity: isHovered ? 1 : 0,
              y: isHovered ? "100%" : "0",
            }}
            exit={{
              opacity: 0,
              y: "100%",
            }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          />
          {/* Top-left border */}
          <motion.div
            className={styles.topBorderLeft}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{
              position: "absolute",
              left: "0",
              top: 0,
              height: "2px",
              backgroundColor: "white",
              boxShadow: "0 0 8px white",
              transformOrigin: "right center",
              width: "45%",
            }}
          />
          {/* Top-right border */}
          <motion.div
            className={styles.topBorderRight}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{
              position: "absolute",
              right: "0",
              top: 0,
              height: "2px",
              backgroundColor: "white",
              boxShadow: "0 0 8px white",
              transformOrigin: "left center",
              width: "45%",
            }}
          />
          {/* Left border */}
          <motion.div
            className={styles.leftBorder}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: isHovered ? 1 : 0 }}
            transition={{
              duration: 0.2,
              ease: "easeInOut",
              delay: isHovered ? 0.3 : 0,
            }}
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: "2px",
              height: "100%",
              backgroundColor: "white",
              boxShadow: "0 0 8px white",
              transformOrigin: "top",
            }}
          />
          {/* Right border */}
          <motion.div
            className={styles.rightBorder}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: isHovered ? 1 : 0 }}
            transition={{
              duration: 0.2,
              ease: "easeInOut",
              delay: isHovered ? 0.3 : 0,
            }}
            style={{
              position: "absolute",
              right: 0,
              top: 0,
              width: "2px",
              height: "100%",
              backgroundColor: "white",
              boxShadow: "0 0 8px white",
              transformOrigin: "top",
            }}
          />
          <span className={styles.buttonText}>
            {isLoading ? (
              <AiOutlineLoading3Quarters className={styles.spinner} />
            ) : (
              <>
                {text.toUpperCase()}
                {callIcon ? (
                  <MdCall style={{ marginLeft: "10px" }} />
                ) : !bookingNumber ? (
                  <img
                    src={carIcon.src}
                    alt="car"
                    style={{ marginLeft: "10px" }}
                  />
                ) : null}
              </>
            )}
          </span>
        </button>
      </div>
    </div>
  );
};

export default TopCornerButton;
