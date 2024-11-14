import { MdArrowRight } from "react-icons/md";
import styles from "./callbackform.module.scss";
import left_pointer from "../../../assets/left_pointer.png";
import { IoIosArrowForward } from "react-icons/io";
import { motion } from "framer-motion";
import { useState } from "react";

const FormComponent = () => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div className={styles.formContainer}>
      <h2 className={styles.heading}>
        Prefer us to reach out to you? Share your details,
        <br />
        and we&apos;ll get back to you.
      </h2>

      <form className={styles.form}>
        <input
          type="text"
          placeholder="First Name *"
          required
          className={styles.input}
        />
        <input
          type="tel"
          placeholder="Mobile *"
          required
          className={styles.input}
        />
        <input type="email" placeholder="Email" className={styles.input} />

        <div className={styles.buttonContainer}>
          <button
            className={styles.button}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            aria-label="Reserve button"
          >
            <div className={styles.buttonBackground} />
            <motion.div
              className={styles.buttonBackgroundRed}
              initial={{ y: 0 }}
              animate={{ y: isHovered ? "100%" : 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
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
                backgroundColor: "#a92518",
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
                backgroundColor: "#a92518",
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
                backgroundColor: "#a92518",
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
                backgroundColor: "#a92518",
                transformOrigin: "top",
              }}
            />
            <span className={styles.buttonText}>
              REQUEST A CALLBACK
              <IoIosArrowForward style={{ marginLeft: "10px" }} />
            </span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormComponent;
