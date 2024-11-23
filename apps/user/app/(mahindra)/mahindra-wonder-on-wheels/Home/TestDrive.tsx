"use client";
import React from "react";
import styles from "./TestDrive.module.scss";
// Placeholder images and icons
import topImage from "../../../../assets/1234.png";
import bottomImage1 from "../../../../assets/13.png";
import bottomImage2 from "../../../../assets/BE-6e_Front_Side_Shot_C_TV2.png";
import icon1 from "../../../../assets/icon1.png";
import icon2 from "../../../../assets/icon2.png";
import icon3 from "../../../../assets/icon3.png";
import { motion } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { IoIosArrowForward } from "react-icons/io";
const TestDriveComponent = ({
  bookingNumber,
}: {
  bookingNumber: string | null;
}) => {
  const [isInView, setIsInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const router = useRouter();
  return (
    <div className={styles.maindiv}>
      <div className={styles.container}>
        {/* The first Image */}
        <div className={styles.topImageContainer}>
          <div className={styles.topImageStyles}>
            <motion.img
              src={topImage.src}
              alt="The top image"
              style={{
                borderRadius: "30px", // Apply border radius directly to the image
              }}
              initial={{ width: "100%", height: "auto", y: 0 }}
              whileInView={{
                width: "100%",
                height: "auto",
                scale: 0.75,
                transformOrigin: "left bottom",
              }}
              whileHover={{
                width: "100%",
                height: "auto",
                scale: 0.75,
              }}
              transition={{
                duration: 1.3,
                ease: "easeInOut",
                width: { duration: 1.3, ease: "easeInOut" },
                height: { duration: 1.3, ease: "easeInOut" },
                y: { duration: 1.3, ease: "easeInOut" },
              }}
            />
          </div>
        </div>
        <div className={styles.mainHeadingContainer}>
          <motion.div
            className={styles.mainHeading}
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: false, margin: "-50px" }}
          >
            <h1>More about Wonder on Wheels</h1>
          </motion.div>
          <motion.div
            className={styles.mainSubheading}
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: false, margin: "-50px" }}
          >
            <p>
              Wonder on wheels is an immersive drive experience crafted to get
              your review on our eSUVs – it is not a sales pitch.
            </p>
          </motion.div>
        </div>
        {/* Features List */}
        <div className={styles.featuresListContainer}>
          <div className={styles.featuresList}>
            {/* The heading and the subheading */}
            <div className={styles.features}>
              <div className={styles.featuresContainer}>
                {/* Here comes the Image */}
                <div className={styles.iconContainer}>
                  <img
                    src={icon1.src}
                    alt="Diamond icon"
                    className={styles.icon}
                  />
                </div>

                {/* here comes the text */}
                <div className={styles.featuresText}>
                  <h1>Exclusive Invitation</h1>
                  <p>
                    Limited and by invite only exclusive experiential drives
                    hand-picked for those who move the world.
                  </p>
                </div>
              </div>
              {/* Icon2 */}
              <div className={styles.featuresContainer}>
                {/* Here comes the Image */}
                <div className={styles.iconContainer}>
                  <img
                    src={icon2.src}
                  alt="Diamond icon"
                  className={styles.icon}
                  />
                </div>
                {/* here comes the text */}
                <div className={styles.featuresText}>
                  <h1>At your doorstep, on your schedule</h1>
                  <p>
                    Experience these Wonders at the location and time of your
                    choice - during weekends or even during your daily drive to
                    work.
                  </p>
                </div>
              </div>
              {/* Icon3 */}
              <div className={styles.featuresContainer}>
                {/* Here comes the Image */}
                <div className={styles.iconContainer}>
                  <img
                    src={icon3.src}
                  alt="Diamond icon"
                  className={styles.icon}
                  />
                </div>
                {/* here comes the text */}
                <div className={styles.featuresText}>
                  <h1>Immersive product experience</h1>
                  <p>
                    A 90 minute long unique & immersive experience delivered by
                    a product expert that can be also be customized to your
                    preference.
                  </p>
                </div>
              </div>
            </div>
            {!bookingNumber && (
              <div className={styles.buttonContainer}>
                <button
                  className={styles.button}
                  onClick={() =>
                    router.push("/mahindra-wonder-on-wheels/booking/contact-form")
                  }
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  aria-label="Reserve button"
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
                      boxShadow: "0 0 8px white", // Added glow effect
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
                      boxShadow: "0 0 8px white", // Added glow effect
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
                      boxShadow: "0 0 8px white", // Added glow effect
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
                      boxShadow: "0 0 8px white", // Added glow effect
                      transformOrigin: "top",
                    }}
                  />
                  <span className={styles.buttonText}>
                    RESERVE YOUR SPOT NOW
                    <IoIosArrowForward style={{ marginLeft: "10px" }} />
                  </span>
                </button>
              </div>
            )}
          </div>
          <div className={styles.bottomImage1}>
            <motion.img
              src={bottomImage1.src}
              alt="Bottom image 2"
              initial={{
                width: "100%",
                height: "auto",
                x: 100, // Start from right
                zIndex: 0,
              }}
              whileInView={{
                width: "100%",
                height: "auto",
                x: 0,
                zIndex: -50,
                transition: {
                  duration: 1.3,
                  ease: "easeOut",
                },
              }}
              viewport={{ once: false }}
            />
          </div>
        </div>
      </div>
      <div className={styles.bottomImage2Container}>
        <div className={styles.bottomImage2}>
          {" "}
          <motion.img
            src={bottomImage2.src}
            alt="Bottom image 2"
            initial={{
              width: "100%",
              height: "auto",
              y: 100,
              zIndex: 0,
              opacity: 0,
            }}
            whileInView={{
              width: "100%",
              height: "auto",
              y: 0,
              zIndex: 100,
              opacity: 1,
              transition: {
                duration: 1.3,
                ease: "easeOut",
              },
            }}
            viewport={{ once: false }}
          />
        </div>
      </div>
    </div>
  );
};
export default TestDriveComponent;
