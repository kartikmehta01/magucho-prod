import { motion } from "framer-motion";
import styles from "./Carousel.module.scss";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import backgroundImage from "../../../assets/carousel_background.png";
import image2 from "../../../assets/topImage.png";
import image3 from "../../../assets/mnm_be_cars.png";
import { useState } from "react";

const Carousel = () => {
  const [isHovered, setIsHovered] = useState(false);
  const borderVariants = {
    initial: {
      width: "20px",
      left: "50%",
      x: "-50%",
      opacity: 0,
    },
    hover: (direction: any) => ({
      width: "20px",
      left: direction === "left" ? "0%" : "100%",
      x: direction === "left" ? "0%" : "-100%",
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    }),
  };
  const slides = [
    {
      image: backgroundImage.src,
      smallImage: image2.src,
      title: "SUPERFAST CHARGING",
      description:
        "Introducing the game-changing feature that will revolutionize your driving experience - Superfast Charging!",
    },
    {
      image: image2.src,
      smallImage: image3.src,
      title: "SUPERFAST CHARGING",
      description:
        "Experience unmatched power and performance with our cutting-edge technology.",
    },
    {
      image: image3.src,
      smallImage: image2.src,
      title: "SMART CONNECTIVITY",
      description:
        "Stay connected with advanced features and seamless integration.",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className={styles.maindiv}>
      <div className={styles.container} style={{ position: "relative" }}>
        <motion.img
          key={currentSlide}
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -300, opacity: 0 }}
          transition={{ duration: 0.5 }}
          src={slides[currentSlide].image}
          alt="Background"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            position: "absolute",
            top: 0,
            left: 0,
          }}
        />
        <div
          style={{
            position: "relative",
            background:
              "linear-gradient(0deg, rgba(0, 0, 0, 0.92) 31.57%, rgba(0, 0, 0, 0) 100%)",
            width: "100%",
            height: "100%",
          }}
        >
          <div className={styles.mainContainer}>
            <div className={styles.leftcontainer}>
              <div className={styles.textcontainer}>
                <motion.h1
                  key={slides[currentSlide].title}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className={styles.title}
                >
                  {slides[currentSlide].title}
                </motion.h1>
                <motion.p
                  key={slides[currentSlide].description}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className={styles.sub_heading}
                >
                  {slides[currentSlide].description}
                </motion.p>
              </div>

              <div className={styles.buttons}>
                <div
                  className={styles.button1}
                  aria-label="Next"
                  onClick={nextSlide}
                >
                  <IoIosArrowBack />
                </div>
                <div
                  className={styles.button1}
                  aria-label="Next"
                  onClick={nextSlide}
                >
                  <IoIosArrowForward />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Carousel;
