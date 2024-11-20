"use client";

import { useAppContext } from "provider/StoreProvider";
import { useEffect, useState } from "react";
import styles from "./secretary.module.scss";
import { toast, ToastContainer } from "react-toastify";
import CustomButton from "../../../Home/AnimatedButton/Button";
import { IoIosArrowBack } from "react-icons/io";
export default function SecretaryOption({
  onNext,
  onPrev,
  isSecretary,
  setIsSecretary,
  totalSteps,
  setTotalSteps,
}: {
  onNext: any;
  onPrev: any;
  isSecretary: boolean;
  setIsSecretary: any;
  totalSteps: number;
  setTotalSteps: any;
}) {
  const { campaignCode } = useAppContext();
  const [formData, setFormData] = useState({
    name: "",
    mobilePrimary: "",
  });

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const errors = {
    name: "",
    mobilePrimary: "",
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    console.log(formData);
  };

  useEffect(() => {
    if (isSecretary) {
      setTotalSteps(3);
    } else {
      setTotalSteps(5);
    }
  }, [isSecretary]);

  return (
    <div className="">
              <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
      />
      <div className={styles.backButton} onClick={onPrev}>
        <IoIosArrowBack />
      </div>

    <div className={styles.mainDiv}>

      <div className={styles.title}>
        <h1>How would you like to proceed?</h1>
        <p>
          Complete the booking yourself or let your secretary handle rest of the
          booking.
        </p>
      </div>
      <div className={styles.options}>
        <div className={styles.option} onClick={() => setIsSecretary(false)}>
          <div
            className={
              !isSecretary
                ? styles.icon + " " + styles.customColor
                : styles.icon
            }
          >
            {!isSecretary ? <div className={styles.checked}></div> : ""}
          </div>
          <div className={styles.optionText}>I'll handle the booking.</div>
        </div>
        <div className={styles.option} onClick={() => setIsSecretary(true)}>
          <div
            className={
              isSecretary ? styles.icon + " " + styles.customColor : styles.icon
            }
          >
            {isSecretary ? <div className={styles.checked}></div> : ""}
          </div>
          <div className={styles.optionText}>Share with my secretary</div>
        </div>
      </div>
      {isSecretary && (
        <div className={styles.secretary}>
          <div className={styles.copyLinkDiv}>
            <div className={styles.copyLinkText}>
              Share the following link with your secretary
            </div>
            <div
              className={styles.copyLinkIcon}
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                toast.success("Link copied to clipboard");
              }}
            >
              <svg
                width="24"
                height="12"
                viewBox="0 0 24 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10.832 11.8346H6.16537C4.55148 11.8346 3.17578 11.2659 2.03828 10.1284C0.900781 8.99089 0.332031 7.61519 0.332031 6.0013C0.332031 4.38741 0.900781 3.01172 2.03828 1.87422C3.17578 0.736719 4.55148 0.167969 6.16537 0.167969H10.832V2.5013H6.16537C5.19314 2.5013 4.36675 2.84158 3.6862 3.52214C3.00564 4.20269 2.66536 5.02908 2.66536 6.0013C2.66536 6.97352 3.00564 7.79991 3.6862 8.48047C4.36675 9.16103 5.19314 9.5013 6.16537 9.5013H10.832V11.8346ZM7.33203 7.16797V4.83464H16.6654V7.16797H7.33203ZM13.1654 11.8346V9.5013H17.832C18.8043 9.5013 19.6306 9.16103 20.3112 8.48047C20.9918 7.79991 21.332 6.97352 21.332 6.0013C21.332 5.02908 20.9918 4.20269 20.3112 3.52214C19.6306 2.84158 18.8043 2.5013 17.832 2.5013H13.1654V0.167969H17.832C19.4459 0.167969 20.8216 0.736719 21.9591 1.87422C23.0966 3.01172 23.6654 4.38741 23.6654 6.0013C23.6654 7.61519 23.0966 8.99089 21.9591 10.1284C20.8216 11.2659 19.4459 11.8346 17.832 11.8346H13.1654Z"
                  fill="white"
                />
              </svg>
              Copy Link
            </div>
          <div className={styles.shareButton} onClick={() => {
            if (navigator.share) {
              navigator.share({
                title: 'Share this link',
                url: window.location.href,
              })
            } 
          }}>
            <button className={styles.button}>Share</button>
          </div>
          </div>
          <div className={styles.orText}>
            <div className={styles.orLine}></div>
            OR
            <div className={styles.orLine}></div>
          </div>
          <div className={styles.secretaryContactDetailsForm}>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name *"
                required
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
                  style={{
                    color: "gray",
                    fontSize: "12px",
                    marginTop: "-20px",
                  }}
                >
                  Enter your name
                </span>
              )}
              <input
                type="text"
                name="mobilePrimary"
                value={formData.mobilePrimary.slice(0, 10)}
                onChange={handleChange}
                placeholder="Mobile Number *"
                required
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
                  style={{
                    color: "gray",
                    fontSize: "12px",
                    marginTop: "-20px",
                  }}
                >
                  Enter your mobile number
                </span>
              )}
              <div className={styles.buttonContainer}>
                <CustomButton
                  type="submit"
                  text="Submit"
                  onClick={() => handleSubmit}
                  isLoading={false}
                />
              </div>
            </form>
          </div>
        </div>
      )}
      {!isSecretary && <CustomButton text="Next" onClick={onNext} />}
    </div>
    </div>
  );
}
