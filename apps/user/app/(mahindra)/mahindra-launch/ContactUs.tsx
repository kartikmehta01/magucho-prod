import ContactForm from "./booking/contact-form/page";
import styles from "./ContactUs.module.scss";
import { MdCall } from "react-icons/md";
import FormComponent from "./Form";
import { motion } from "framer-motion";
import Link from "next/link";
import whatsappIcon from "../../../assets/whatsapp_icon.png";
import phoneCallIcon from "../../../assets/phone-call.png";

const ContactUsMahindra = () => {
  return (
    <div className={styles.mainDiv}>
      <div className={styles.container}>
        {/* This is the text container */}
        <div className={styles.textContainer}>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Got Questions? <br /> We’re here to help!
          </motion.h1>
          <p>
            Have any query about the experiential drives or want us to book your
            spot
          </p>
          <div className={styles.contactContainer}>
            <Link href="tel:+9118002664002" className={styles.callIcon}>
              <img
                src={phoneCallIcon.src}
                alt="call"
                className={styles.whatsappIcon}
              />
              Call us <span className={styles.callNumber}>at 18002664002</span>
            </Link>

            <Link
              href="https://wa.me/9987133405"
              className={styles.whatsappLink}
              target="_blank"
            >
              <img
                src={whatsappIcon.src}
                alt="whatsapp"
                className={styles.whatsappIcon}
              />
              <span>Whatsapp us</span>
            </Link>
          </div>
        </div>

        {/* <div className={styles.formContainer}>
          <FormComponent />
        </div> */}
      </div>
    </div>
  );
};

export default ContactUsMahindra;
