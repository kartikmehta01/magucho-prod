import ContactForm from "./booking/contact-form/page";
import styles from "./ContactUs.module.scss";
import { MdCall } from "react-icons/md";
import FormComponent from "./Form";
import { motion } from "framer-motion";
import Link from "next/link";
import whatsappIcon from "../../../assets/whatsapp_icon.png";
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
            <div className={styles.callIcon}>
              <MdCall />
              Call us at +91 987654321
            </div>

            <Link
              href="https://wa.me/987654321"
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
