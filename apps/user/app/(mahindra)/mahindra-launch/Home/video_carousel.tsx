import styles from "./Videocarousel.module.scss";
import {
  MAHINDRA_CAROUSEL_VIDEO1,
  MAHINDRA_CAROUSEL_VIDEO2,
  MAHINDRA_CAROUSEL_VIDEO3,
} from "../../../../assets";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
const VideoCarousel = () => {
  const [currentVideo, setCurrentVideo] = useState(1);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const handleTouchStart = (e: any) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchMove = (e: any) => {
    touchEndX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = () => {
    const distance = touchEndX.current - touchStartX.current;
    const minSwipeDistance = 50;
    if (distance > minSwipeDistance) {
      // Swipe right
      setCurrentVideo((prev) => (prev === 1 ? 3 : prev - 1)); // Move to the previous video, loop back to 3 from 1
    } else if (distance < -minSwipeDistance) {
      // Swipe left
      setCurrentVideo((prev) => (prev === 3 ? 1 : prev + 1)); // Move to the next video, loop back to 1 from 3
    }
  };
  return (
    <div
      className={styles.maindiv}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className={styles.container}>
        <div className={styles.videoContainer}>
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: currentVideo === 1 ? 0 : "-100%" }}
            transition={{ duration: 0.5 }}
            style={{
              display: currentVideo === 1 ? "flex" : "none",
              justifyContent: "center",
              height: "100%",
              alignItems: "center",
              maxWidth: "100%",
            }}
          >
            <video
              src={MAHINDRA_CAROUSEL_VIDEO1}
              autoPlay
              loop
              muted
              playsInline
              className={styles.video}
            >
              Your browser does not support the video tag.
            </video>
          </motion.div>
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: currentVideo === 2 ? 0 : "100%" }}
            transition={{ duration: 0.5 }}
            style={{
              display: currentVideo === 2 ? "flex" : "none",
              justifyContent: "center",
              height: "100%",
              alignItems: "center",
              maxWidth: "100%",
            }}
          >
            {currentVideo === 2 && (
              <video
                src={MAHINDRA_CAROUSEL_VIDEO2}
                className={styles.video}
                autoPlay
                loop
                muted
                playsInline
              >
                Your browser does not support the video tag.
              </video>
            )}
          </motion.div>
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: currentVideo === 3 ? 0 : "100%" }}
            transition={{ duration: 0.5 }}
            style={{
              display: currentVideo === 3 ? "flex" : "none",
              justifyContent: "center",
              height: "100%",
              alignItems: "center",
              maxWidth: "100%",
            }}
          >
            {currentVideo === 3 && (
              <video
                src={MAHINDRA_CAROUSEL_VIDEO3}
                className={styles.video}
                autoPlay
                loop
                muted
                playsInline
              >
                Your browser does not support the video tag.
              </video>
            )}
          </motion.div>
        </div>
        <div className={styles.bottomContainer}>
          <div className={styles.dotsContainer}>
            <div
              className={currentVideo === 1 ? styles.dotFilled : styles.dot}
              onClick={() => setCurrentVideo(1)}
            ></div>
            <div
              className={currentVideo === 2 ? styles.dotFilled : styles.dot}
              onClick={() => setCurrentVideo(2)}
            ></div>
            <div
              className={currentVideo === 3 ? styles.dotFilled : styles.dot}
              onClick={() => setCurrentVideo(3)}
            ></div>
          </div>
          <div className={styles.textContainer}>
            <motion.h1
              className={styles.h1}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              {currentVideo === 1
                ? "SNEAK PEAK of our Electric Origin SUVs"
                : currentVideo === 2
                  ? "SNEAK PEAK of our Electric Origin SUVs"
                  : "SNEAK PEAK of our Electric Origin SUVs"}
            </motion.h1>
            <p>
              {currentVideo === 1
                ? "Be among the first to experience the next Indian icons"
                : currentVideo === 2
                  ? "Be among the first to experience the next Indian icons"
                  : "Be among the first to experience the next Indian icons"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default VideoCarousel;
