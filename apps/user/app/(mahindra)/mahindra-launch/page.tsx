"use client";

import "assets/style/styles";
import { MAHINDRA_LANDING_VIDEO } from "../../../assets";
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

const MahindraLaunchPage = () => {
  const router = useRouter();
  const controls = useAnimation();
  const [isInView, setIsInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isValidated, setIsValidated] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const storedData = typeof window !== 'undefined' ? localStorage.getItem("codeValidationData") : null;
      const parsedData = storedData ? JSON.parse(storedData) : null;
      return parsedData?.data?.status === "valid";
    }
    return false;
  });

  // localStorage.removeItem("codeValidationData");
  // localStorage.removeItem("FormData");

  console.log(typeof window !== 'undefined' ? localStorage.getItem("campainCode") : null);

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
            <div className={styles.bookDrive}>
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
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut <br /> labore et dolore magna
                aliqua.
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
                    Reserve Your Exclusive Experience
                    <IoIosArrowForward style={{ marginLeft: "10px" }} />
                  </span>
                </button>
              </div>
            </div>
          </motion.section>

          <motion.section
            className={styles.videoSection}
            style={{ color: "red" }}
          >
            <motion.div
              className={styles.videoContainer}
              initial={{ width: "850px", height: "508px" }}
              animate={controls}
              transition={{ duration: 1, ease: "easeInOut" }}
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                margin: "0 auto",
                overflow: "hidden",
                borderRadius: "24px",
                maxWidth: "100%",
              }}
            >
              <video
                ref={videoRef}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "24px",
                }}
                autoPlay
                loop
                muted
                playsInline
              >
                <source src={MAHINDRA_LANDING_VIDEO} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </motion.div>
          </motion.section>
        </div>
        <ExplorerShowcase />
        <Carousel />
        <VideoCarousel />
        <TestDriveComponent />
        <SpecsComponent />
        <ContactUsMahindra />
        <MahindraLaunchFooter />
      </div>
    );
  }
};

export default MahindraLaunchPage;
