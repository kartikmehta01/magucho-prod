import { useState } from "react";
import { MAHINDRA_NEW_CAR_IMAGE } from "../../../../../assets";
import styles from "./contact-form.module.scss";

const data = localStorage.getItem("codeValidationData");
const parsedData = data ? JSON.parse(data) : null;
const assignedUser = parsedData?.data?.assignedUser;
console.log(assignedUser);

const ContactForm = ({ onNext }: { onNext: any }) => {
  const [formData, setFormData] = useState({
    firstName: assignedUser?.firstname || "",
    mobilePrimary: assignedUser?.phone || "",
    mobileSecondary: "",
    email: assignedUser?.email || "",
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
              value={formData.firstName}
              onChange={handleChange}
              placeholder="First Name *"
            />
            <input
              type="text"
              name="mobilePrimary"
              value={formData.mobilePrimary}
              onChange={handleChange}
              placeholder="Mobile (primary) *"
            />
            <input
              type="text"
              name="mobileSecondary"
              value={formData.mobileSecondary}
              onChange={handleChange}
              placeholder="Mobile (secondary)"
            />
            <input
              type="text"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email *"
            />
            <input
              type="text"
              name="pincode"
              value={formData.pincode}
              onChange={handleChange}
              placeholder="Pincode *"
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
