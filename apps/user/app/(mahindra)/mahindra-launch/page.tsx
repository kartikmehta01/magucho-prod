"use client";

import "assets/style/styles";
// import { MAHINDRA_LANDING_VIDEO } from "../../../assets";
import logo from "../../../assets/logo.png";
import carIcon from "../../../assets/car.png";
import { useRouter } from "next/navigation";
import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import styles from "./mahindra-launch.module.scss";
import ExplorerShowcase from "./ExplorerShowcase";
import Carousel from "./Carousel";
import VideoCarousel from "./video_carousel";
import TestDriveComponent from "./TestDrive";
import SpecsComponent from "./SpecsComponent";
import ContactUsMahindra from "./ContactUs";
import MahindraLaunchFooter from "./Footer";
import { IoIosArrowForward } from "react-icons/io";
import Invite_code from "./(invite_code)/Invite_code";
import first_image from "../../../assets/1_image.png";

const MahindraLaunchPage = () => {
  const router = useRouter();
  const controls = useAnimation();
  const [isInView, setIsInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isValidated, setIsValidated] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedData = localStorage.getItem("campainCode");
      if (storedData) {
        setIsValidated(true);
      }
    }
  }, []);

  // localStorage.removeItem("campainCode");
  // localStorage.removeItem("FormData");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.5 }
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => {
      if (videoRef.current) {
        observer.unobserve(videoRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isInView) {
      controls.start({
        width: 1278,
        height: 763,
        transition: { duration: 1.2, ease: "easeInOut" },
      });
    } else {
      controls.start({
        width: 850,
        height: 508,
        transition: { duration: 1.2, ease: "easeInOut" },
      });
    }
  }, [isInView, controls]);

  const fadeInFromBottom = {
    initial: { opacity: 0, y: 30 }, // Start below and transparent
    animate: { opacity: 1, y: 0 }, // End at normal position and fully visible
    transition: {
      duration: 1,
      ease: "easeOut",
      delay: 0.2,
    },
  };

  const handleReserveClick = () => {
    router.push("/mahindra-launch/booking/contact-form");
  };

  if (!isValidated) {
    return <Invite_code onValidation={() => setIsValidated(true)} />;
  } else {
    return (
      <div
        style={{ backgroundColor: "#000", overflowX: "hidden" }}
        className={styles.maindiv}
      >
        <div className={styles.pageContainer}>
          <div
            className={styles.bookDriveContainer}
            style={{
              display: "flex",
              justifyContent: "flex-end",
              width: "100",
            }}
          >
            {/* Book Drive */}
            <div className={styles.bookDrive} onClick={handleReserveClick}>
              <h3 className="text-sm">Book Drive</h3>
              <img src={carIcon.src} alt="car" />
            </div>
          </div>
          <motion.section
            className={styles.topSection}
            {...fadeInFromBottom}
            key="section"
          >
            <div className={styles.contentContainer}>
              <motion.img
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1.7,
                  ease: "easeOut",
                  delay: 0.2,
                }}
                src={logo.src}
                alt="Logo"
                className={styles.logo}
              />
              <h1>INTRODUCING</h1>
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1.7,
                  ease: "easeOut",
                  delay: 0.2,
                }}
                className={styles.heading}
              >
                Wonder on Wheels
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1.7,
                  ease: "easeOut",
                  delay: 0.2,
                }}
              >
                Exclusive by-invite only experiential drives of Mahindra’s{" "}
                Electric Origin SUVs - crafted <br />
                for those who move the world!
              </motion.p>
              <div
                className={styles.buttonContainer}
                onClick={handleReserveClick}
              >
                <button
                  className={styles.button}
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
            </div>
          </motion.section>

          {isInView ? (
            <motion.img
              src={first_image.src}
              alt="Mahindra Landing"
              initial={{ scale: 0.8 }}
            />
          ) : (
            <motion.img
              src={first_image.src}
              alt="Mahindra Landing"
              initial={{ scale: 0.8 }}
              whileInView={{ scale: isInView ? 1 : 0.8 }}
              animate={{ scale: isInView ? 1 : 0.8 }}
              transition={{ duration: 1, ease: "easeInOut" }}
            />
          )}
        </div>
        <ExplorerShowcase />
        {/* <Carousel /> */}
        <VideoCarousel />
        <div className={styles.BlackBox}></div>
        <TestDriveComponent />
        {/* <SpecsComponent /> */}
        <ContactUsMahindra />
        <MahindraLaunchFooter />
      </div>
    );
  }
};

export default MahindraLaunchPage;
