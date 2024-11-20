"use client";
import { useEffect, useState } from "react";
import image from "../../../../../assets/8.png";
import styles from "./contact-form.module.scss";
import * as yup from "yup";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useRouter } from "next/navigation";
import { useAppContext } from "provider/StoreProvider";
import { validateInviteCode } from "../../service";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import CustomButton from "../../Home/AnimatedButton/Button";

const validationSchema = yup.object().shape({
  name: yup.string().required("Name is required"),
  mobilePrimary: yup
    .string()
    .matches(/^[1-9][0-9]{9}$/, "Mobile number must be 10 digits")
    .required("Primary mobile is required"),
  mobileSecondary: yup
    .string()
    .test(
      "mobile-secondary-validation",
      "Mobile number must be 10 digits",
      function (value) {
        if (!value || value === "") return true; // Allow empty secondary numbers
        return /^[1-9][0-9]{9}$/.test(value || "");
      }
    )
    .test(
      "mobile-secondary-unique",
      "Secondary mobile number must be different from the primary number",
      function (value) {
        return value !== this.parent.mobilePrimary; // Compare with mobilePrimary
      }
    ),
  email: yup.string().email("Invalid email").required("Email is required"),
});

const ContactForm = ({ onNext }: { onNext: any }) => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    mobilePrimary: "",
    mobileSecondary: "",
    email: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const { campaignCode, setCampaignCode } = useAppContext();

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const checkInviteCode = async () => {
      if (campaignCode) {
        const inviteCodeValidation = await validateInviteCode(campaignCode!);
        if (!inviteCodeValidation) {
          alert("Invite code expired, please try again");
          router.push("/mahindra-launch");
          setCampaignCode(null);
        }
      }
    };
    checkInviteCode();
  }, [campaignCode]);

  useEffect(() => {
    const formData = localStorage.getItem("FormData");
    if (formData) {
      setFormData(JSON.parse(formData));
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    // Allow only digits for mobile numbers and pincode
    if (name === "mobilePrimary" || name === "mobileSecondary") {
      let digitsOnlyValue = value.replace(/\D/g, "");

      if (
        (name === "mobilePrimary" || name === "mobileSecondary") &&
        digitsOnlyValue.startsWith("0")
      ) {
        digitsOnlyValue = digitsOnlyValue.slice(1); // Remove leading zero
      }

      setFormData({ ...formData, [name]: digitsOnlyValue });
    } else {
      setFormData({ ...formData, [name]: value });
    }

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const addUserDataToLocalStorage = (data: any) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("FormData", JSON.stringify(data));
      // Set expiry time to 60 minutes from now
      const expiryTime = new Date().getTime() + 60 * 60 * 1000;
      localStorage.setItem("FormDataExpiry", expiryTime.toString());
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      await validationSchema.validate(formData, { abortEarly: false });
      addUserDataToLocalStorage(formData);
      onNext("contactData", formData);
    } catch (err) {
      if (err instanceof yup.ValidationError) {
        const validationErrors: Record<string, string> = {};
        err.inner.forEach((error) => {
          if (error.path) {
            validationErrors[error.path] = error.message;
          }
        });
        setErrors(validationErrors);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.mainDiv}>
      <p
        className={styles.backButton}
        onClick={() => router.push("/mahindra-launch")}
      >
        <IoIosArrowBack />
      </p>
      <div className={styles.container}>
        {/* This is the form container */}
        <div className={styles.formContainer}>
          <h1>Contact info</h1>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name *"
            />
            {errors.name ? (
              <span
                style={{
                  color: "#A92518",
                  fontSize: "12px",
                  marginTop: "-20px",
                }}
              >
                {errors.name}
              </span>
            ) : (
              <span
                style={{ color: "gray", fontSize: "12px", marginTop: "-20px" }}
              >
                Guest participating in the experience
              </span>
            )}
            <input
              type="text"
              name="mobilePrimary"
              value={formData.mobilePrimary.slice(0, 10)}
              onChange={handleChange}
              placeholder="Mobile (primary) *"
            />
            {errors.mobilePrimary ? (
              <span
                style={{
                  color: "#A92518",
                  fontSize: "12px",
                  marginTop: "-20px",
                }}
              >
                {errors.mobilePrimary}
              </span>
            ) : (
              <span
                style={{ color: "gray", fontSize: "12px", marginTop: "-20px" }}
              >
                Participating guest’s contact detail
              </span>
            )}
            <input
              type="text"
              name="mobileSecondary"
              value={formData.mobileSecondary.slice(0, 10)}
              onChange={handleChange}
              placeholder="Mobile (secondary)"
            />
            {errors.mobileSecondary ? (
              <span
                style={{
                  color: "#A92518",
                  fontSize: "12px",
                  marginTop: "-20px",
                }}
              >
                {errors.mobileSecondary}
              </span>
            ) : (
              <span
                style={{ color: "gray", fontSize: "12px", marginTop: "-20px" }}
              >
                Personal assistant’s contact for coordination (optional)
              </span>
            )}
            <input
              type="text"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email *"
            />
            {errors.email ? (
              <span
                style={{
                  color: "#A92518",
                  fontSize: "12px",
                  marginTop: "-20px",
                }}
              >
                {errors.email}
              </span>
            ) : (
              <span
                style={{ color: "gray", fontSize: "12px", marginTop: "-20px" }}
              >
                Participating guest’s email ID
              </span>
            )}
            <div className={styles.buttonContainer}>
              <CustomButton
                type="submit"
                text="Next"
                onClick={() => console.log("clicked")}
                isLoading={isLoading}
              />
            </div>
          </form>
        </div>
        <div className={styles.imageContainer}>
          <img
            src={image.src}
            alt="mahindra new car"
            className={styles.img}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
