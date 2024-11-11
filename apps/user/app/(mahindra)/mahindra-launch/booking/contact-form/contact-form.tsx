import { useState } from "react";
import { MAHINDRA_NEW_CAR_IMAGE } from "../../../../../assets";
import styles from "./contact-form.module.scss";

const ContactForm = ({ onNext }: { onNext: any }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    mobilePrimary: "",
    mobileSecondary: "",
    email: "",
    pincode: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // The form submission isn't working because the submit button is outside the form
    // and not properly connected. Let's add the handler to the button click instead
    onNext();
  };

  console.log("Styles object:", styles);

  return (
    <div className={styles.mainDiv}>
      <div className={styles.container}>
        {/* This is the form container */}
        <div className={styles.formContainer}>
          <h1>Contact info</h1>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="firstName"
              onChange={handleChange}
              placeholder="First Name *"
            />
            <input
              type="text"
              name="firstName"
              onChange={handleChange}
              placeholder="Mobile (primary) *"
            />
            <input
              type="text"
              name="firstName"
              onChange={handleChange}
              placeholder="Mobile (secondary)"
            />
            <input
              type="text"
              name="firstName"
              onChange={handleChange}
              placeholder="Email *"
            />
            <input
              type="text"
              name="firstName"
              onChange={handleChange}
              placeholder="Pincode *    "
            />
            <button className={styles.submitButton} type="submit">
              Submit
            </button>
          </form>
        </div>

        <div className={styles.imageContainer}>
          <img
            src={MAHINDRA_NEW_CAR_IMAGE}
            alt="mahindra new car"
            className={styles.img}
          />
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
