import ContactForm from "./booking/contact-form/page";
import styles from "./ContactUs.module.scss";
import { MdCall } from "react-icons/md";
import FormComponent from "./Form";
import { motion } from "framer-motion";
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
            Got Questions? We're Here to Help!
          </motion.h1>
          <p>
            Have any doubts about the new cars or want to skip the forms and
            book a test ride directly? We're just a call away!
          </p>
          <div className={styles.callIcon}>
            <MdCall />
            Call us at +91 987654321
          </div>
        </div>

        <div className={styles.formContainer}>
          <FormComponent />
        </div>
      </div>
    </div>
  );
};

export default ContactUsMahindra;
