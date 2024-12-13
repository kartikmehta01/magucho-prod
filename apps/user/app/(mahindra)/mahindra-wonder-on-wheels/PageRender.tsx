"use client";
import "assets/style/styles";
import {
  MAHINDRA_CAROUSEL_VIDEO3,
  MAHINDRA_CAROUSEL_VIDEO4,
} from "../../../assets";
import logo from "../../../assets/logo.png";
import carIcon from "../../../assets/car.png";
import { useRouter } from "next/navigation";
import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import styles from "./mahindra-launch.module.scss";
import ExplorerShowcase from "./Home/ExplorerShowcase";
import VideoCarousel from "./Home/video_carousel";
import TestDriveComponent from "./Home/TestDrive";
import ContactUsMahindra from "./Home/ContactUs";
import MahindraLaunchFooter from "./Home/Footer";
import {
  IoIosArrowForward,
  IoIosVolumeHigh,
  IoIosVolumeMute,
} from "react-icons/io";
import Invite_code from "./(invite_code)/Invite_code";
// import first_image from "../../../assets/1_image.png";
import { useAppContext } from "provider/StoreProvider";
import TopCornerButton from "./Home/AnimatedButton/TopCornerButton";
import { GoMute, GoUnmute } from "react-icons/go";

const MahindraLaunchPage = () => {
  const router = useRouter();
  const controls = useAnimation();
  const [isInView, setIsInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mobileVideoRef = useRef<HTMLVideoElement>(null);
  const [isMobileVideoInView, setIsMobileVideoInView] = useState(false);
  const [isValidated, setIsValidated] = useState<boolean>(false);
  const { campaignCode, bookingNumber, setBookingNumber } = useAppContext();
  const [mute, setMute] = useState(true);
  const [mobileMute, setMobileMute] = useState(true);

  useEffect(() => {
    console.log(campaignCode);
    if (campaignCode) {
      setIsValidated(true);
    }
  }, [campaignCode]);

  useEffect(() => {
    if (!bookingNumber) {
      // read from local storage
      const bookingNumber =
        typeof window !== "undefined"
          ? localStorage.getItem("bookingNumber")
          : null;
      setBookingNumber(bookingNumber || null);
    }
  }, [bookingNumber]);

  useEffect(() => {
    // Only run this effect if we're on the homepage (isValidated is true)
    if (!videoRef.current || !(isValidated || bookingNumber)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.5 }
    );

    // Observe as soon as the component mounts and videoRef is available
    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    // Cleanup function to disconnect observer
    return () => {
      observer.disconnect();
    };
  }, [isValidated, bookingNumber]); // Add isValidated to dependencies to re-run when validation status changes

  useEffect(() => {
    // Only run this effect if we're on the homepage (isValidated is true)
    if (!mobileVideoRef.current || !(isValidated || bookingNumber)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsMobileVideoInView(entry.isIntersecting);
      },
      { threshold: 0.6 }
    );

    // Observe as soon as the component mounts and videoRef is available
    if (mobileVideoRef.current) {
      observer.observe(mobileVideoRef.current);
    }

    // Cleanup function to disconnect observer
    return () => {
      if (mobileVideoRef.current) {
        observer.disconnect();
      }
    };
  }, [isValidated, bookingNumber]);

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

  useEffect(() => {
    if (isMobileVideoInView) {
      controls.start({
        width: 850,
        height: 508,
      });
    }
  }, [isMobileVideoInView, controls]);

  const fadeInFromBottom = {
    initial: { opacity: 0, y: 30 }, // Start below and transparent
    animate: { opacity: 1, y: 0 }, // End at normal position and fully visible
    transition: {
      duration: 1,
      ease: "easeOut",
      delay: 0.2,
    },
  };

  // useEffect(() => {
  //   console.log("Is in view:", isInView);
  // }, [isInView]);

  const handleReserveClick = () => {
    router.push("/mahindra-wonder-on-wheels/booking/contact-form");
  };

  const moveToBookingDetails = () => {
    router.push(
      "/mahindra-wonder-on-wheels/booking/contact-form/booking-details?bookingNo=" +
        bookingNumber
    );
  };

  useEffect(() => {
    const videoElement = videoRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoElement?.classList.add("in-view");
        } else {
          videoElement?.classList.remove("in-view");
        }
      },
      { threshold: 0.1 } // Adjust threshold as needed
    );

    if (videoElement) {
      observer.observe(videoElement);
    }

    return () => {
      if (videoElement) {
        observer.unobserve(videoElement);
      }
    };
  }, []);

  if (!isValidated && !bookingNumber) {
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
              width: "100%",
            }}
          >
            {/* Book Drive */}
            {/* <div className={styles.bookDrive} onClick={handleReserveClick}>
              <h3 className="text-sm">Book Drive</h3>
              <img src={carIcon.src} alt="car" />
            </div> */}
            <TopCornerButton
              text={bookingNumber ? "View Booking" : "Reserve Now"}
              onClick={
                bookingNumber ? moveToBookingDetails : handleReserveClick
              }
              bookingNumber={bookingNumber}
            />
          </div>
          <motion.section
            className={styles.topSection}
            {...fadeInFromBottom}
            key="section"
          >
            <div className={styles.contentContainer}>
              <img src={logo.src} alt="Logo" className={styles.logo} />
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
                An Exclusive Personal Invitation to Experience
              </motion.p>
              <motion.h3
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1.7,
                  ease: "easeOut",
                  delay: 0.2,
                }}
              >
                Mahindra’s Electric Origin SUVs 
                <br />
              </motion.h3>
              {!bookingNumber && (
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
                      RESERVE YOUR EXPERIENCE
                      <IoIosArrowForward style={{ marginLeft: "10px" }} />
                    </span>
                  </button>
                </div>
              )}
            </div>
          </motion.section>

          {/* <div className={styles.firstImageContainer} ref={imageRef}>
            <motion.img
              src={first_image.src}
              alt="Mahindra Landing"
              initial={{ scale: 0.8 }}
              animate={isInView ? { scale: 1 } : { scale: 0.8 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              className={styles.firstImage}
            />
          </div> */}
          {/* <motion.section
            className={styles.videoSectionWeb}
            onClick={() => setMute(!mute)}
          >
            <motion.div
              className={styles.videoContainer}
              initial={{ width: "850px", height: "508px" }} // Initial dimensions
              animate={controls} // Controlled by Framer Motion
              transition={{ duration: 1, ease: "easeInOut" }}
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                margin: "0 auto",
                overflow: "hidden",
                borderRadius: "24px",
                maxWidth: "100%",
                position: "relative",
                cursor: "pointer",
              }}
            >
              <div
                className={styles.muteIcon}
                onClick={() => setMute(!mute)}
                style={{ position: "absolute", bottom: "20px", right: "20px" }}
              >
                {mute ? (
                  <GoMute style={{ color: "#fff", fontSize: "28px" }} />
                ) : (
                  <GoUnmute style={{ color: "#fff", fontSize: "28px" }} />
                )}
              </div>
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
                muted={mute}
                playsInline
              >
                <source src={MAHINDRA_CAROUSEL_VIDEO3} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </motion.div>
          </motion.section>
          <motion.section
            className={styles.videoSectionMobile}
            onClick={() => setMobileMute(!mobileMute)}
          >
            <motion.div
              className={styles.videoContainer}
              initial={{ scale: 0.8 }} // Initial dimensions
              animate={isMobileVideoInView ? { scale: 1 } : { scale: 0.8 }} // Controlled by Framer Motion
              transition={{ duration: 1, ease: "easeInOut" }}
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                margin: "0 auto",
                overflow: "hidden",
                borderRadius: "24px",
                maxWidth: "100%",
                position: "relative",
              }}
            >
              <div
                className={styles.muteIcon}
                onClick={() => setMobileMute(!mobileMute)}
                style={{ position: "absolute", bottom: "20px", right: "20px", zIndex: 100, cursor: "pointer" }}
              >
                {mobileMute ? (
                  <GoMute style={{ color: "#fff", fontSize: "28px" }} />
                ) : (
                  <GoUnmute style={{ color: "#fff", fontSize: "28px" }} />
                )}
              </div>
              <video
                ref={mobileVideoRef}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "24px",
                }}
                autoPlay
                loop
                muted={mobileMute}
                playsInline
              >
                <source src={MAHINDRA_CAROUSEL_VIDEO4} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </motion.div>
          </motion.section> */}

        </div>
        <ExplorerShowcase />
        {/* <Carousel /> */}
        {/* <VideoCarousel /> */}
        <div className={styles.BlackBox}></div>
        <TestDriveComponent bookingNumber={bookingNumber} />
        {/* <SpecsComponent /> */}
        <ContactUsMahindra />
        <MahindraLaunchFooter />
      </div>
    );
  }
};

export default MahindraLaunchPage;
