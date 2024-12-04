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

const guestValidationSchema = yup.object().shape({
  guestName: yup.string().required("Name is required"),
  guestMobile: yup
    .string()
    .matches(/^[1-9][0-9]{9}$/, "Mobile number must be 10 digits")
    .required("Mobile number is required"),
  guestEmail: yup.string().email("Invalid email").required("Email is required"),
});

const reserverValidationSchema = yup.object().shape({
  reserverName: yup.string().required("Name is required"),
  reserverMobile: yup
    .string()
    .matches(/^[1-9][0-9]{9}$/, "Mobile number must be 10 digits")
    .required("Mobile number is required"),
  reserverEmail: yup
    .string()
    .email("Invalid email")
    .required("Email is required"),
});

const ContactForm = ({ onNext }: { onNext: any }) => {
  const [tandcError, setTandcError] = useState(false);
  const router = useRouter();
  const [guestFormData, setGuestFormData] = useState({
    guestName: "",
    guestMobile: "",
    guestEmail: "",
  });
  const [reserverFormData, setReserverFormData] = useState({
    reserverName: "",
    reserverMobile: "",
    reserverEmail: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const { campaignCode, setCampaignCode } = useAppContext();
  const { isSecretaryFlow, setIsSecretaryFlow } = useAppContext();
  const [isTandCChecked, setIsTandCChecked] = useState(isSecretaryFlow);
  const [sameAsAbove, setSameAsAbove] = useState(false);
  const [guestErrors, setGuestErrors] = useState<Record<string, string>>({});
  const [reserverErrors, setReserverErrors] = useState<Record<string, string>>(
    {}
  );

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
    const savedData = localStorage.getItem("FormData");
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      setGuestFormData({
        guestName: parsedData.guestName || "",
        guestMobile: parsedData.guestMobile || "",
        guestEmail: parsedData.guestEmail || "",
      });
      setReserverFormData({
        reserverName: parsedData.reserverName || "",
        reserverMobile: parsedData.reserverMobile || "",
        reserverEmail: parsedData.reserverEmail || "",
      });
    }
  }, []);

  useEffect(() => {
    if (sameAsAbove) {
      setReserverFormData({
        reserverName: guestFormData.guestName,
        reserverMobile: guestFormData.guestMobile,
        reserverEmail: guestFormData.guestEmail,
      });
    }
  }, [sameAsAbove, guestFormData]);

  const handleGuestChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let updatedValue = value;

    if (name === "guestMobile") {
      updatedValue = value.replace(/\D/g, "");
      if (updatedValue.startsWith("0")) {
        updatedValue = updatedValue.slice(1);
      }
    }

    setGuestFormData({ ...guestFormData, [name]: updatedValue });
    if (guestErrors[name]) {
      setGuestErrors({ ...guestErrors, [name]: "" });
    }

    if (sameAsAbove) {
      const reserverKey = name.replace("guest", "reserver");
      setReserverFormData((prev) => ({ ...prev, [reserverKey]: updatedValue }));
    }
  };

  const handleReserverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!sameAsAbove) {
      const { name, value } = e.target;
      let updatedValue = value;

      if (name === "reserverMobile") {
        updatedValue = value.replace(/\D/g, "");
        if (updatedValue.startsWith("0")) {
          updatedValue = updatedValue.slice(1);
        }
      }

      setReserverFormData({ ...reserverFormData, [name]: updatedValue });
      if (reserverErrors[name]) {
        setReserverErrors({ ...reserverErrors, [name]: "" });
      }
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
      await guestValidationSchema.validate(guestFormData, {
        abortEarly: false,
      });

      if (!sameAsAbove) {
        await reserverValidationSchema.validate(reserverFormData, {
          abortEarly: false,
        });
      }

      const combinedData = {
        ...guestFormData,
        ...reserverFormData,
      };

      localStorage.setItem("FormData", JSON.stringify(combinedData));
      const expiryTime = new Date().getTime() + 60 * 60 * 1000;
      localStorage.setItem("FormDataExpiry", expiryTime.toString());

      onNext("contactData", combinedData);
    } catch (err) {
      if (err instanceof yup.ValidationError) {
        const errors: Record<string, string> = {};
        err.inner.forEach((error) => {
          if (error.path) {
            if (error.path.startsWith("guest")) {
              setGuestErrors((prev) => ({
                ...prev,
                [error.path as string]: error.message,
              }));
            } else {
              setReserverErrors((prev) => ({
                ...prev,
                [error.path as string]: error.message,
              }));
            }
          }
        });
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
        <div className={styles.formContainer}>
          <h1 className={styles.title}>Drop your details here!</h1>

          <form onSubmit={handleSubmit}>
            <div className={styles.singleForm}>
              <h1
                style={{ paddingBottom: "10px" }}
                className={styles.formHeading}
              >
                RESERVE FOR (GUEST)
              </h1>
              <input
                type="text"
                name="guestName"
                value={guestFormData.guestName}
                onChange={handleGuestChange}
                placeholder="Guest Full Name *"
                disabled={isSecretaryFlow}
              />
              <span style={{ color: "#A92518", fontSize: "12px" }}>
                {guestErrors.guestName}
              </span>

              <input
                type="text"
                name="guestMobile"
                value={guestFormData.guestMobile.slice(0, 10)}
                onChange={handleGuestChange}
                placeholder="Whatsapp Number *"
                maxLength={10}
                disabled={isSecretaryFlow}
              />
              <span style={{ color: "#A92518", fontSize: "12px" }}>
                {guestErrors.guestMobile}
              </span>

              <input
                type="text"
                name="guestEmail"
                value={guestFormData.guestEmail}
                onChange={handleGuestChange}
                placeholder="Email ID *"
                disabled={isSecretaryFlow}
              />
              <span style={{ color: "#A92518", fontSize: "12px" }}>
                {guestErrors.guestEmail}
              </span>

              <p className={styles.note}>
                *Please note we will verify the guest's license before the
                drive.
              </p>
            </div>

            <div className={styles.singleForm}>
              <h1 className={styles.formHeading}>RESERVE BY</h1>
              <div
                className={styles.sameAsAbove}
                onClick={() => !isSecretaryFlow && setSameAsAbove(!sameAsAbove)}
              >
                {sameAsAbove ? (
                  <IoMdCheckbox style={{ width: "20px", height: "20px" }} />
                ) : (
                  <div
                    style={{
                      width: "20px",
                      height: "20px",
                      border: "1px solid gray",
                      backgroundColor: "transparent",
                    }}
                  />
                )}
                <p style={{ fontFamily: "var(--font-poppins)" }}>
                  Same as above
                </p>
              </div>

              <input
                type="text"
                name="reserverName"
                value={reserverFormData.reserverName}
                onChange={handleReserverChange}
                placeholder="Full Name *"
                disabled={sameAsAbove || isSecretaryFlow}
              />
              <span style={{ color: "#A92518", fontSize: "12px" }}>
                {reserverErrors.reserverName}
              </span>

              <input
                type="text"
                name="reserverMobile"
                value={reserverFormData.reserverMobile.slice(0, 10)}
                onChange={handleReserverChange}
                placeholder="Whatsapp Number *"
                maxLength={10}
                disabled={sameAsAbove || isSecretaryFlow}
              />
              <span style={{ color: "#A92518", fontSize: "12px" }}>
                {reserverErrors.reserverMobile}
              </span>

              <input
                type="text"
                name="reserverEmail"
                value={reserverFormData.reserverEmail}
                onChange={handleReserverChange}
                placeholder="Email ID *"
                disabled={sameAsAbove || isSecretaryFlow}
              />
              <span style={{ color: "#A92518", fontSize: "12px" }}>
                {reserverErrors.reserverEmail}
              </span>
            </div>

            <div className={styles.buttonContainer}>
              <div className={styles.tandcContainer}>
                <div
                  className={styles.checkbox}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (isSecretaryFlow) return;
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
                    <div>
                      I also consent to being contacted by Mahindra & Mahindra
                      and its associates regarding my expressed interest,
                      through phone calls, WhatsApp, or other communication
                      channels.
                    </div>
                    <div style={{ marginTop: "10px" }}>
                      Where a booking is made by a person on behalf of another:
                      I am authorized to act as the lawful agent to make this
                      booking on behalf of the Guest named herein.
                    </div>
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
