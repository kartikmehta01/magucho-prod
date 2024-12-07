import React from "react";
import styles from "./ExplorerShowcase.module.scss";
import gray_car from "../../../../assets/be_6_car.png";
import blue_car from "../../../../assets/11.png";
import arrow1 from "../../../../assets/arrow.png";
import arrow2 from "../../../../assets/arrow_down.png";
import { motion } from "framer-motion";
import be6e_logo from "../../../../assets/be_6_logo_he.png";
import xuv_logo from "../../../../assets/xev_9e_logo_he.png";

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
              <img src={be6e_logo.src} alt="BE_text" className={styles.be_text} />
              <p className={styles.description} style={{ width: "100%" }}>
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
              <img src={xuv_logo.src} alt="BE_text" className={styles.be_text} />
              <p className={styles.description} style={{ width: "100%" }}>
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
