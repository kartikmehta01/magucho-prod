import styles from "./Videocarousel.module.scss";
import {
  MAHINDRA_CAROUSEL_VIDEO1,
  MAHINDRA_LANDING_VIDEO,
} from "../../../assets";
import { motion } from "framer-motion";
import { useState } from "react";

const VideoCarousel = () => {
  const [currentVideo, setCurrentVideo] = useState(1);

  return (
    <div className={styles.maindiv}>
      <div className={styles.maincontainer}>
        <div className={styles.container}>
          <div className={styles.videoContainer}>
            <motion.div
              initial={{ x: 0 }}
              animate={{ x: currentVideo === 1 ? 0 : "-100%" }}
              transition={{ duration: 0.5 }}
              style={{ display: currentVideo === 1 ? "block" : "none" }}
            >
              <video
                src={MAHINDRA_CAROUSEL_VIDEO1}
                className={styles.video}
                autoPlay
                loop
                muted
                playsInline
              >
                Your browser does not support the video tag.
              </video>
            </motion.div>

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: currentVideo === 2 ? 0 : "100%" }}
              transition={{ duration: 0.5 }}
              style={{ display: currentVideo === 2 ? "block" : "none" }}
            >
              <video
                src={MAHINDRA_LANDING_VIDEO}
                className={styles.video}
                autoPlay
                loop
                muted
                playsInline
              >
                Your browser does not support the video tag.
              </video>
            </motion.div>
          </div>

          <div className={styles.dotsContainer}>
            <div
              className={currentVideo === 1 ? styles.dotFilled : styles.dot}
              onClick={() => setCurrentVideo(1)}
            ></div>
            <div
              className={currentVideo === 2 ? styles.dotFilled : styles.dot}
              onClick={() => setCurrentVideo(2)}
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
              {currentVideo === 1 ? "LOREM IPSUM DOLOR" : "SECOND VIDEO TITLE"}
            </motion.h1>
            <p className={styles.p}>
              {currentVideo === 1
                ? "Introducing the game-changing feature that will revolutionize your driving experience - Superfast Charging!"
                : "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCarousel;
