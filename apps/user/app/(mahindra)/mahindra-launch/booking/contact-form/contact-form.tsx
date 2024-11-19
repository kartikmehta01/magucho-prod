"use client";
import { useEffect, useState } from "react";
import image from "../../../../../assets/8.png";
import styles from "./contact-form.module.scss";
import * as yup from "yup";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useRouter } from "next/navigation";
import { useAppContext } from "provider/StoreProvider";
import {
  addToWaitlist,
  validateInviteCode,
  validatePincode,
} from "../../service";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

const validationSchema = yup.object().shape({
  name: yup.string().required("Name is required"),
  mobilePrimary: yup
    .string()
    .matches(/^[0-9]{10}$/, "Mobile number must be 10 digits")
    .required("Primary mobile is required"),
  mobileSecondary: yup
    .string()
    .test(
      "mobile-secondary-validation",
      "Mobile number must be 10 digits",
      function (value) {
        // If value is an empty string, it's valid.
        if (value === "") return true;
        // Otherwise, check if it's exactly 10 digits.
        return /^[0-9]{10}$/.test(value || "");
      }
    ),

  email: yup.string().email("Invalid email").required("Email is required"),
  // pincode: yup
  //   .string()
  //   .length(6, "Pincode must be exactly 6 digits")
  //   .matches(/^[0-9]{6}$/, "Pincode must be exactly 6 digits and numeric")
  //   .required("Pincode is required"),
});

const ContactForm = ({ onNext }: { onNext: any }) => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    mobilePrimary: "",
    mobileSecondary: "",
    email: "",
    pincode: "",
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
    if (
      name === "mobilePrimary" ||
      name === "mobileSecondary" ||
      name === "pincode"
    ) {
      const digitsOnlyValue = value.replace(/\D/g, "");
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

  // const checkAndRemoveExpiredData = () => {
  //   if (typeof window === 'undefined') return;
  //   const expiryTime = localStorage.getItem("FormDataExpiry");
  //   if (expiryTime && new Date().getTime() > parseInt(expiryTime)) {
  //     localStorage.removeItem("FormData");
  //     localStorage.removeItem("FormDataExpiry");
  //   }
  // };

  // // Check and remove expired data every minute
  // setInterval(checkAndRemoveExpiredData, 60 * 1000);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      await validationSchema.validate(formData, { abortEarly: false });
      addUserDataToLocalStorage(formData);
      setIsLoading(false);
      onNext();
      // const pincodeValidation = await validatePincode(
      //   formData.pincode,
      //   campaignCode!
      // );
      // if (pincodeValidation.success) {
      //   onNext();
      //   setIsLoading(false);
      // } else {
      //   setIsLoading(false);
      //   setErrors({
      //     pincode: pincodeValidation.message,
      //   });
      // }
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
    }
  };

  const handleWaitlist = async () => {
    const waitlistResponse = await addToWaitlist(
      formData.name,
      formData.email,
      formData.mobilePrimary,
      formData.pincode
    );
    if (waitlistResponse.success) {
      router.push("/mahindra-launch/booking/contact-form/waitlist");
    }
  };

  return (
    <div className={styles.mainDiv}>
      <a href="/mahindra-launch" className={styles.backButton}>
        <IoIosArrowBack />
      </a>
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
            {/* <input
              type="text"
              name="pincode"
              value={formData.pincode}
              onChange={(e) => {
                handleChange(e);
              }}
              placeholder="Pincode *"
            /> */}
            {errors.pincode ? (
              <span
                style={{
                  color: "#A92518",
                  fontSize: "12px",
                  marginTop: "-20px",
                }}
              >
                {errors.pincode === "This pincode is not serviceable" ? (
                  <div className={styles.waitlistContainer}>
                    Pin code unserviceable. Please try a different Pincode or{" "}
                    <span
                      style={{
                        color: "white",
                        textDecoration: "underline",
                        cursor: "pointer",
                      }}
                      onClick={handleWaitlist}
                    >
                      Click here to request for waitlisting.
                    </span>
                  </div>
                ) : (
                  errors.pincode
                )}
              </span>
            ) : (
              <span
                style={{ color: "gray", fontSize: "12px", marginTop: "-20px" }}
              >
                {/* Pincode of location for pickup* */}
              </span>
            )}
            <button
              className={styles.submitButton}
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? (
                <AiOutlineLoading3Quarters className={styles.spinner} />
              ) : (
                <>Next <IoIosArrowForward /></>
              )}
            </button>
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
