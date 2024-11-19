import React from "react";
import styles from "./ExplorerShowcase.module.scss";
import gray_car from "../../../../assets/18.png";
import blue_car from "../../../../assets/11.png";
import arrow1 from "../../../../assets/arrow.png";
import arrow2 from "../../../../assets/arrow_down.png";
import be_05 from "../../../../assets/be_05.png";
import xuv_ev9 from "../../../../assets/xuv_ev9.png";
import { motion } from "framer-motion";
import xev_9e from "../../../../assets/xev_9e.png";
import be6e_img from "../../../../assets/be6e_img.png";

const ExplorerShowcase = () => {
  return (
    <div className={styles.container}>
      <div className={styles.showcase}>
        {/* Left Car Section */}
        <div className={styles.explorerSection}>
          <motion.img
            src={arrow1.src}
            alt="Arrow"
            className={styles.arrow1}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            viewport={{ once: false }}
          />
          <div className={styles.gray_car_container}>
            <img
              src={gray_car.src}
              alt="Gray Car"
              className={styles.carImage}
            />
            <motion.div
              className={styles.textContainer}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              viewport={{ once: false }}
            >
              <img src={be6e_img.src} alt="BE_text" className={styles.be_text} />
              <p className={styles.description}>
                A racing inspired Electric Origin SUV ready to beat everyone
                with its bold, athletic performance.
              </p>
            </motion.div>
          </div>
        </div>
        {/* Right Car Section */}
        <div className={styles.explorerSection}>
          <div className={styles.blue_car_container}>
            <motion.div
              className={`${styles.textContainer} ${styles.textContainer2}`}
              initial={{ opacity: 0, y: 50, width: "100%" }}
              whileInView={{ opacity: 1, y: 0, width: "100%" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              viewport={{ once: false }}
            >
              <img src={xev_9e.src} alt="BE_text" className={styles.be_text} />
              <p className={styles.description}>
                The next Indian icon ready to redefine luxury with its
                unmissable design and unparalleled tech.
              </p>
            </motion.div>
            <img
              src={blue_car.src}
              alt="Gray Car"
              className={styles.carImage}
            />
          </div>
          <motion.img
            src={arrow2.src}
            alt="Arrow"
            className={styles.arrow2}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            viewport={{ once: false }}
          />
        </div>
      </div>
    </div>
  );
};
export default ExplorerShowcase;
