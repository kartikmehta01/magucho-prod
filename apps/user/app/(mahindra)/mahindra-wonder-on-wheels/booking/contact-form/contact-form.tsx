"use client";
import { useEffect, useState } from "react";
import image from "../../../../../assets/8.png";
import styles from "./contact-form.module.scss";
import * as yup from "yup";
import {
  IoIosArrowBack,
  IoIosArrowForward,
  IoMdCheckboxOutline,
  IoMdCheckbox,
} from "react-icons/io";
import { useRouter } from "next/navigation";
import { useAppContext } from "provider/StoreProvider";
import { validateInviteCode } from "../../service";
import CustomButton from "../../Home/AnimatedButton/Button";
import Link from "next/link";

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
  const [tandcError, setTandcError] = useState(false);
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    mobilePrimary: "",
    mobileSecondary: "",
    email: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const { campaignCode, setCampaignCode } = useAppContext();
  const { isSecretaryFlow, setIsSecretaryFlow } = useAppContext();
  const [isTandCChecked, setIsTandCChecked] = useState(isSecretaryFlow);

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const checkInviteCode = async () => {
      if (campaignCode) {
        const inviteCodeValidation = await validateInviteCode(campaignCode!);
        if (!inviteCodeValidation) {
          alert("Invite code expired, please try again");
          router.push("/mahindra-wonder-on-wheels");
          setCampaignCode(null);
        }
      }
    };
    checkInviteCode();
  }, [campaignCode]);

  useEffect(() => {
    const formData = localStorage.getItem("FormData");
    if (formData) {
      const parsedFormData = JSON.parse(formData);
      setFormData({
        name: parsedFormData.name || "",
        mobilePrimary: parsedFormData.mobilePrimary || "",
        mobileSecondary: parsedFormData.mobileSecondary || "",
        email: parsedFormData.email || "" ,
      });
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

    if (!isTandCChecked) {
      setTandcError(true);
      return;
    }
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
        onClick={() => router.push("/mahindra-wonder-on-wheels")}
      >
        <IoIosArrowBack />
      </p>
      <div className={styles.container}>
        {/* This is the form container */}
        <div className={styles.formContainer}>
          <h1>Drop your details here!</h1>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              disabled={isSecretaryFlow}
              value={formData.name}
              onChange={handleChange}
              placeholder="Guest Full Name *"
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
              disabled={isSecretaryFlow}
              onChange={handleChange}
              placeholder="Guest Whatsapp Number *"
              maxLength={10}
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
              name="email"
              value={formData.email}
              disabled={isSecretaryFlow}
              onChange={handleChange}
              placeholder="Guest Email ID *"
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
              <div className={styles.tandcContainer}>
                <div
                  className={styles.checkbox}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (isSecretaryFlow) {
                      return;
                    }
                    setIsTandCChecked(!isTandCChecked);
                    setTandcError(false);
                  }}
                >
                  {isTandCChecked ? (
                    <IoMdCheckbox style={{ width: "20px", height: "20px" }} />
                  ) : (
                    <div
                      style={{
                        width: "20px",
                        height: "20px",
                        border: tandcError
                          ? "1px solid #A92518"
                          : "1px solid gray",
                        backgroundColor: "transparent",
                      }}
                    />
                  )}
                </div>
                <div className={styles.tandc}>
                  <span>I agree to the website's </span>
                  <Link href="/terms-and-conditions.html" target="_blank">
                    Terms & Conditions
                  </Link>{" "}
                  <span>and</span>{" "}
                  <Link href="/privacy-policy.html" target="_blank">
                    Privacy Policy
                  </Link>
                  .{" "}
                  <span className={styles.tandc}>
                    I also consent to being contacted by Mahindra & Mahindra and
                    its associates regarding my expressed interest, through
                    phone calls, WhatsApp, or other communication channels.
                  </span>
                </div>
              </div>

              <CustomButton
                type="submit"
                text="Confirm"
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
