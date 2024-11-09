import { MdArrowRight } from "react-icons/md";
import styles from "./callbackform.module.scss";
import left_pointer from "../../../assets/left_pointer.png";

const FormComponent = () => {
  return (
    <div className={styles.formContainer}>
      <h2 className={styles.heading}>
        Prefer us to reach out to you? Share your details,
        <br />
        and we&apos;ll get back to you.
      </h2>

      <form className={styles.form}>
        <input
          type="text"
          placeholder="First Name *"
          required
          className={styles.input}
        />
        <input
          type="tel"
          placeholder="Mobile *"
          required
          className={styles.input}
        />
        <input type="email" placeholder="Email" className={styles.input} />

        <button type="submit" className={styles.button}>
          REQUEST A CALLBACK
          <img
            src={left_pointer.src}
            alt="arrow"
            className={styles.arrow_icon}
          />
        </button>
      </form>
    </div>
  );
};

export default FormComponent;
