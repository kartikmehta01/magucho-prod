import { useEffect, useState } from "react";
import {
  DriveExperience,
  useSubmitFeedbackMutation,
} from "../../../../../../store/apiServices/driveExperienceApi";
import Image from "next/image";
import EmptyStarIcon from "@/assets/images/vendor/feedback_start_empty.svg";
import RatedStarIcon from "@/assets/images/vendor/feedback_start_rated.svg";
import "./../../index.scss";
import { CiStar } from "react-icons/ci";
import { FaStar } from "react-icons/fa6";
import ImageWithPlaceholder from "@/elements/ImageWithPlaceholder";
interface Props {
  onNext: () => void;
  bookingNumber: string;
  bookingDriveExperience: DriveExperience | null;
}
const VEHICLE_ATTRIBUTES = [
  { key: "exteriorFront", label: "Exterior Design - Front" },
  { key: "exteriorRear", label: "Exterior Design - Rear" },
  { key: "interiorDesign", label: "Interior Design & Colour" },
  { key: "overallSize", label: "Overall size of the vehicle" },
  { key: "fitAndFinish", label: "Fit & Finish" },
  { key: "powerAndPickup", label: "Power & Pickup" },
  { key: "rideAndSuspension", label: "Ride & Suspension" },
  { key: "easeOfDriving", label: "Ease of Driving" },
  { key: "secondRowComfort", label: "2nd Row Seating Comfort" },
  { key: "ingressEgress", label: "Ingress & Egress" },
  { key: "cabinSpace", label: "Cabin Space" },
  { key: "frunkSpace", label: "Frunk Space" },
  { key: "infotainment", label: "Infotainment" },
  { key: "audioExperience", label: "Audio Experience" },
  {
    key: "userExperienceControls",
    label: "User Experience – Touch & Physical Controls",
  },
  { key: "varietyOfFeatures", label: "Overall Variety of Features" },
  { key: "rHUD", label: "RHUD" },
  { key: "autoPark", label: "Autopark" },
  { key: "adas", label: "ADAS" },
  { key: "vehicleCleanliness", label: "Cleanliness of the vehicle" },
  { key: "driveManagerBehavior", label: "Drive Manager behavior" },
  { key: "driveManagerKnowledge", label: "Drive Manager knowledge" },
];

const CustomerFeedback = ({
  onNext,
  bookingNumber,
  bookingDriveExperience,
}: Props) => {
  const [submitFeedback] = useSubmitFeedbackMutation();
  const [feedback, setFeedback] = useState({
    vehicleName: "",
    overallRating: 0,
    designation: "",
    customerProfession: "",
    rangeAnxiety: null as boolean | null,
    companyName: "",
    attributes: Object.fromEntries(
      VEHICLE_ATTRIBUTES.map((attr) => [attr.key, 0])
    ),
    wowRating: 0,
    likelyToPurchase: null as boolean | null,
    otherVehicles: "",
    additionalFeedback: "",
    wantToPlaceBooking: null as boolean | null,
    interestedModel: "",
    alternateContactName: "",
    alternateContactNumber: "",
  });

  useEffect(() => {
    if (bookingDriveExperience?.feedback?.questions) {
      const feedbackData = bookingDriveExperience.feedback.questions.reduce(
        (acc, { key, answer }) => {
          if (key === "overallRating" || key === "wowRating") {
            return { ...acc, [key]: parseInt(answer) || 0 };
          }
          if (key === "rangeAnxiety" || key === "likelyToPurchase") {
            return {
              ...acc,
              [key]: answer === "Yes" ? true : answer === "No" ? false : null,
            };
          }
          if (key === "wantToPlaceBooking") {
            return {
              ...acc,
              [key]: answer === "Yes" ? true : answer === "No" ? false : null,
            };
          }
          if (VEHICLE_ATTRIBUTES.some((attr) => attr.key === key)) {
            return {
              ...acc,
              attributes: {
                ...acc.attributes,
                [key]: parseInt(answer) || 0,
              },
            };
          }
          return { ...acc, [key]: answer };
        },
        feedback
      );

      setFeedback(feedbackData);
    }
  }, [bookingDriveExperience]);

  const handleSubmit = async () => {
    const questions = [
      {
        key: "vehicleName",
        question: "Which vehicle do you currently drive?",
        answer: feedback.vehicleName,
      },
      {
        key: "overallRating",
        question: "What is your overall rating for the vehicle?",
        answer: feedback.overallRating.toString(),
      },
      {
        key: "customerProfession",
        question: "Customer Profession",
        answer: feedback.customerProfession,
      },
      {
        key: "companyName",
        question: "Name of Company",
        answer: feedback.companyName,
      },
      {
        key: "designation",
        question: "Customer's Designation",
        answer: feedback.designation,
      },
      {
        key: "rangeAnxiety",
        question: "Given the range, would you still feel range anxiety?",
        answer:
          feedback.rangeAnxiety === null
            ? ""
            : feedback.rangeAnxiety
              ? "Yes"
              : "No",
      },
      ...VEHICLE_ATTRIBUTES.map((attr) => ({
        key: attr.key,
        question: attr.label,
        answer: feedback.attributes[attr.key].toString(),
      })),
      {
        key: "wowRating",
        question:
          "How would you rate your 'WOW' drive experience (explanation of features, duration of drive, vehicle condition)",
        answer: feedback.wowRating.toString(),
      },
      {
        key: "likelyToPurchase",
        question: "Are you likely to make a purchase?",
        answer:
          feedback.likelyToPurchase === null
            ? ""
            : feedback.likelyToPurchase
              ? "Yes"
              : "No",
      },
      {
        key: "wantToPlaceBooking",
        question: "Want to place booking?",
        answer:
          feedback.wantToPlaceBooking === null
            ? ""
            : feedback.wantToPlaceBooking
              ? "Yes"
              : "No",
      },
      {
        key: "otherVehicles",
        question: "Can you share names of other vehicles in consideration?",
        answer: feedback.otherVehicles,
      },
      {
        key: "additionalFeedback",
        question: "Please also share any other feedback:",
        answer: feedback.additionalFeedback,
      },
      {
        key: "interestedModel",
        question: "Which model are you interested in purchasing?",
        answer: feedback.interestedModel,
      },
      {
        key: "alternateContactName",
        question: "Alternate contact name for site visit",
        answer: feedback.alternateContactName,
      },
      {
        key: "alternateContactNumber",
        question: "Alternate contact number for site visit",
        answer: feedback.alternateContactNumber,
      },
    ];

    await submitFeedback({
      bookingNumber,
      questions,
    });

    onNext();
  };

  const renderStarRating = (
    value: number,
    onChange: (rating: number) => void
  ) => (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <div key={star} className="star-btn" onClick={() => onChange(star)}>
          <ImageWithPlaceholder
            src={value < star ? EmptyStarIcon : RatedStarIcon}
            alt={`Star ${star}`}
            width={36}
            height={36}
          />
        </div>
      ))}
    </div>
  );

  return (
    <div className="content">
      <h2>Customer feedback</h2>
      <h3>Please collect the following details from the customer</h3>

      <div className="feedback-form">
        <div className="form-group">
          <label>Which vehicle do you currently drive?</label>
          <input
            type="text"
            value={feedback.vehicleName}
            onChange={(e) =>
              setFeedback((prev) => ({
                ...prev,
                vehicleName: e.target.value,
              }))
            }
            placeholder="Vehicle name"
          />
        </div>

        <div className="form-group" style={{display: 'flex', flexDirection: 'column', gap: '5px'}}>
          <label>Customer's Profession</label>
          <select
            value={feedback.customerProfession}
            onChange={(e) =>
              setFeedback((prev) => ({
                ...prev,
                customerProfession: e.target.value,
              }))
            }
            style={{width: '90%', padding: '10px', borderRadius: '10px', border: '1px solid #ccc', outline: 'none'}}  
          >
            <option value="">Select Profession</option>
            <option value="Business Owner">Business Owner</option>
            <option value="Government Official">Government Official</option>
            <option value="Corporate">Corporate Employee</option>
          </select>
        </div>

        <div className="form-group">
          <label>Name of Company</label>
          <input
            type="text"
            value={feedback.companyName}
            onChange={(e) =>
              setFeedback((prev) => ({
                ...prev,
                companyName: e.target.value,
              }))
            }
            placeholder="Company name"
          />
        </div>
        <div className="form-group">
          <label>Customer's Designation</label>
          <input
            type="text"
            value={feedback.designation}
            onChange={(e) =>
              setFeedback((prev) => ({
                ...prev,
                designation: e.target.value,
              }))
            }
            placeholder="Customer's Designation"
          />
        </div>

        <div className="form-group">
          <label>What is your overall rating for the vehicle?</label>
          {renderStarRating(feedback.overallRating, (rating) =>
            setFeedback((prev) => ({
              ...prev,
              overallRating: rating,
            }))
          )}
        </div>

        <div className="form-group">
          <label>Given the range, would you still feel range anxiety?</label>
          <div className="yes-no-buttons">
            <button
              className={`yes ${feedback.rangeAnxiety === true ? "selected" : ""}`}
              onClick={() =>
                setFeedback((prev) => ({
                  ...prev,
                  rangeAnxiety: true,
                }))
              }
            >
              <svg
                width="15"
                height="16"
                viewBox="0 0 15 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <mask
                  id="mask0_2696_19060"
                  style={{ maskType: "alpha" }}
                  maskUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width="15"
                  height="16"
                >
                  <rect y="0.5" width="15" height="15" fill="black" />
                </mask>
                <g mask="url(#mask0_2696_19060)">
                  <path
                    d="M10.9062 13H4.64062V6.125L8.5625 2.25L8.82812 2.53125C8.89062 2.58333 8.94021 2.65625 8.97687 2.75C9.01312 2.84375 9.03125 2.92708 9.03125 3V3.09375L8.39062 6.125H12.7344C12.9948 6.125 13.2292 6.22917 13.4375 6.4375C13.6458 6.64583 13.75 6.88021 13.75 7.14062V7.90625C13.75 7.95833 13.7448 8.01813 13.7344 8.08562C13.724 8.15354 13.7083 8.21875 13.6875 8.28125L11.9688 12.3281C11.8854 12.5156 11.7421 12.6746 11.5387 12.805C11.3358 12.935 11.125 13 10.9062 13ZM5.26562 12.375H10.9062C11 12.375 11.0938 12.3515 11.1875 12.3044C11.2812 12.2577 11.349 12.1771 11.3906 12.0625L13.125 8V7.14062C13.125 7.02604 13.0885 6.93229 13.0156 6.85938C12.9427 6.78646 12.849 6.75 12.7344 6.75H7.625L8.34375 3.34375L5.26562 6.39062V12.375ZM4.64062 6.125V6.75H2.5V12.375H4.64062V13H1.875V6.125H4.64062Z"
                    fill="#00B341"
                  />
                </g>
              </svg>
              Yes
            </button>
            <button
              className={`no ${feedback.rangeAnxiety === false ? "selected" : ""}`}
              onClick={() =>
                setFeedback((prev) => ({
                  ...prev,
                  rangeAnxiety: false,
                }))
              }
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 15 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <mask
                  id="mask0_2696_19067"
                  style={{ maskType: "alpha" }}
                  maskUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width="15"
                  height="15"
                >
                  <rect
                    width="15"
                    height="15"
                    transform="matrix(-1 0 0 1 15 0)"
                    fill="#FA6262"
                  />
                </mask>
                <g mask="url(#mask0_2696_19067)">
                  <path
                    d="M10.9062 3H4.64062V9.875L8.5625 13.75L8.82812 13.4688C8.89062 13.4167 8.94 13.3462 8.97625 13.2575C9.01292 13.1692 9.03125 13.0885 9.03125 13.0156V12.9062L8.39062 9.875H12.7344C12.9948 9.875 13.2292 9.77333 13.4375 9.57C13.6458 9.36708 13.75 9.13542 13.75 8.875V8.09375C13.75 8.04167 13.7448 7.98167 13.7344 7.91375C13.724 7.84625 13.7083 7.78646 13.6875 7.73438L11.9688 3.6875C11.8854 3.48958 11.7421 3.32542 11.5387 3.195C11.3358 3.065 11.125 3 10.9062 3ZM5.26562 3.625H10.9062C11 3.625 11.0938 3.65104 11.1875 3.70312C11.2812 3.75521 11.349 3.83333 11.3906 3.9375L13.125 8V8.875C13.125 8.97917 13.0885 9.06771 13.0156 9.14062C12.9427 9.21354 12.849 9.25 12.7344 9.25H7.625L8.34375 12.6719L5.26562 9.60938V3.625ZM4.64062 9.875V9.25H2.5V3.625H4.64062V3H1.875V9.875H4.64062Z"
                    fill="#FA6262"
                  />
                </g>
              </svg>
              No
            </button>
          </div>
        </div>

        <div className="rating-section">
          <h2>Please rate the vehicle attributes, wherever applicable</h2>
          {VEHICLE_ATTRIBUTES.map((attr) => (
            <div key={attr.key} className="attribute-rating">
              <label>{attr.label}</label>
              {renderStarRating(feedback.attributes[attr.key], (rating) =>
                setFeedback((prev) => ({
                  ...prev,
                  attributes: {
                    ...prev.attributes,
                    [attr.key]: rating,
                  },
                }))
              )}
            </div>
          ))}
        </div>

        <div className="form-group">
          <label style={{ fontSize: "14px", fontWeight: "600" }}>
            How would you rate your 'WOW' drive experience (explanation of
            features, duration of drive, vehicle condition)
          </label>
          {renderStarRating(feedback.wowRating, (rating) =>
            setFeedback((prev) => ({
              ...prev,
              wowRating: rating,
            }))
          )}
        </div>

        <div className="form-group">
          <label>Are you likely to make a purchase?</label>
          <div className="yes-no-buttons">
            <button
              className={`yes ${feedback.likelyToPurchase === true ? "selected" : ""}`}
              onClick={() =>
                setFeedback((prev) => ({ ...prev, likelyToPurchase: true }))
              }
            >
              <svg
                width="15"
                height="16"
                viewBox="0 0 15 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <mask
                  id="mask0_2696_19060"
                  style={{ maskType: "alpha" }}
                  maskUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width="15"
                  height="16"
                >
                  <rect y="0.5" width="15" height="15" fill="black" />
                </mask>
                <g mask="url(#mask0_2696_19060)">
                  <path
                    d="M10.9062 13H4.64062V6.125L8.5625 2.25L8.82812 2.53125C8.89062 2.58333 8.94021 2.65625 8.97687 2.75C9.01312 2.84375 9.03125 2.92708 9.03125 3V3.09375L8.39062 6.125H12.7344C12.9948 6.125 13.2292 6.22917 13.4375 6.4375C13.6458 6.64583 13.75 6.88021 13.75 7.14062V7.90625C13.75 7.95833 13.7448 8.01813 13.7344 8.08562C13.724 8.15354 13.7083 8.21875 13.6875 8.28125L11.9688 12.3281C11.8854 12.5156 11.7421 12.6746 11.5387 12.805C11.3358 12.935 11.125 13 10.9062 13ZM5.26562 12.375H10.9062C11 12.375 11.0938 12.3515 11.1875 12.3044C11.2812 12.2577 11.349 12.1771 11.3906 12.0625L13.125 8V7.14062C13.125 7.02604 13.0885 6.93229 13.0156 6.85938C12.9427 6.78646 12.849 6.75 12.7344 6.75H7.625L8.34375 3.34375L5.26562 6.39062V12.375ZM4.64062 6.125V6.75H2.5V12.375H4.64062V13H1.875V6.125H4.64062Z"
                    fill="#00B341"
                  />
                </g>
              </svg>
              Yes
            </button>
            <button
              className={`no ${feedback.likelyToPurchase === false ? "selected" : ""}`}
              onClick={() =>
                setFeedback((prev) => ({ ...prev, likelyToPurchase: false }))
              }
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 15 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <mask
                  id="mask0_2696_19067"
                  style={{ maskType: "alpha" }}
                  maskUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width="15"
                  height="15"
                >
                  <rect
                    width="15"
                    height="15"
                    transform="matrix(-1 0 0 1 15 0)"
                    fill="#FA6262"
                  />
                </mask>
                <g mask="url(#mask0_2696_19067)">
                  <path
                    d="M10.9062 3H4.64062V9.875L8.5625 13.75L8.82812 13.4688C8.89062 13.4167 8.94 13.3462 8.97625 13.2575C9.01292 13.1692 9.03125 13.0885 9.03125 13.0156V12.9062L8.39062 9.875H12.7344C12.9948 9.875 13.2292 9.77333 13.4375 9.57C13.6458 9.36708 13.75 9.13542 13.75 8.875V8.09375C13.75 8.04167 13.7448 7.98167 13.7344 7.91375C13.724 7.84625 13.7083 7.78646 13.6875 7.73438L11.9688 3.6875C11.8854 3.48958 11.7421 3.32542 11.5387 3.195C11.3358 3.065 11.125 3 10.9062 3ZM5.26562 3.625H10.9062C11 3.625 11.0938 3.65104 11.1875 3.70312C11.2812 3.75521 11.349 3.83333 11.3906 3.9375L13.125 8V8.875C13.125 8.97917 13.0885 9.06771 13.0156 9.14062C12.9427 9.21354 12.849 9.25 12.7344 9.25H7.625L8.34375 12.6719L5.26562 9.60938V3.625ZM4.64062 9.875V9.25H2.5V3.625H4.64062V3H1.875V9.875H4.64062Z"
                    fill="#FA6262"
                  />
                </g>
              </svg>
              No
            </button>
          </div>
        </div>

        <div className="form-group">
          <label>Can you share names of other vehicles in consideration?</label>
          <input
            type="text"
            value={feedback.otherVehicles}
            onChange={(e) =>
              setFeedback((prev) => ({
                ...prev,
                otherVehicles: e.target.value,
              }))
            }
            placeholder="Other vehicles"
          />
        </div>

        <div className="form-group">
          <label>Please also share any other feedback:</label>
          <textarea
            value={feedback.additionalFeedback}
            onChange={(e) =>
              setFeedback((prev) => ({
                ...prev,
                additionalFeedback: e.target.value,
              }))
            }
            placeholder="Type here..."
          />
        </div>

        <div className="form-group">
          <label>Want to place booking?</label>
          <div className="yes-no-buttons">
            <button
              className={`yes ${feedback.wantToPlaceBooking === true ? "selected" : ""}`}
              onClick={() =>
                setFeedback((prev) => ({ ...prev, wantToPlaceBooking: true }))
              }
            >
              <svg
                width="15"
                height="16"
                viewBox="0 0 15 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <mask
                  id="mask0_2696_19060"
                  style={{ maskType: "alpha" }}
                  maskUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width="15"
                  height="16"
                >
                  <rect y="0.5" width="15" height="15" fill="black" />
                </mask>
                <g mask="url(#mask0_2696_19060)">
                  <path
                    d="M10.9062 13H4.64062V6.125L8.5625 2.25L8.82812 2.53125C8.89062 2.58333 8.94021 2.65625 8.97687 2.75C9.01312 2.84375 9.03125 2.92708 9.03125 3V3.09375L8.39062 6.125H12.7344C12.9948 6.125 13.2292 6.22917 13.4375 6.4375C13.6458 6.64583 13.75 6.88021 13.75 7.14062V7.90625C13.75 7.95833 13.7448 8.01813 13.7344 8.08562C13.724 8.15354 13.7083 8.21875 13.6875 8.28125L11.9688 12.3281C11.8854 12.5156 11.7421 12.6746 11.5387 12.805C11.3358 12.935 11.125 13 10.9062 13ZM5.26562 12.375H10.9062C11 12.375 11.0938 12.3515 11.1875 12.3044C11.2812 12.2577 11.349 12.1771 11.3906 12.0625L13.125 8V7.14062C13.125 7.02604 13.0885 6.93229 13.0156 6.85938C12.9427 6.78646 12.849 6.75 12.7344 6.75H7.625L8.34375 3.34375L5.26562 6.39062V12.375ZM4.64062 6.125V6.75H2.5V12.375H4.64062V13H1.875V6.125H4.64062Z"
                    fill="#00B341"
                  />
                </g>
              </svg>
              Yes
            </button>
            <button
              className={`no ${feedback.wantToPlaceBooking === false ? "selected" : ""}`}
              onClick={() =>
                setFeedback((prev) => ({ ...prev, wantToPlaceBooking: false }))
              }
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 15 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <mask
                  id="mask0_2696_19067"
                  style={{ maskType: "alpha" }}
                  maskUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width="15"
                  height="15"
                >
                  <rect
                    width="15"
                    height="15"
                    transform="matrix(-1 0 0 1 15 0)"
                    fill="#FA6262"
                  />
                </mask>
                <g mask="url(#mask0_2696_19067)">
                  <path
                    d="M10.9062 3H4.64062V9.875L8.5625 13.75L8.82812 13.4688C8.89062 13.4167 8.94 13.3462 8.97625 13.2575C9.01292 13.1692 9.03125 13.0885 9.03125 13.0156V12.9062L8.39062 9.875H12.7344C12.9948 9.875 13.2292 9.77333 13.4375 9.57C13.6458 9.36708 13.75 9.13542 13.75 8.875V8.09375C13.75 8.04167 13.7448 7.98167 13.7344 7.91375C13.724 7.84625 13.7083 7.78646 13.6875 7.73438L11.9688 3.6875C11.8854 3.48958 11.7421 3.32542 11.5387 3.195C11.3358 3.065 11.125 3 10.9062 3ZM5.26562 3.625H10.9062C11 3.625 11.0938 3.65104 11.1875 3.70312C11.2812 3.75521 11.349 3.83333 11.3906 3.9375L13.125 8V8.875C13.125 8.97917 13.0885 9.06771 13.0156 9.14062C12.9427 9.21354 12.849 9.25 12.7344 9.25H7.625L8.34375 12.6719L5.26562 9.60938V3.625ZM4.64062 9.875V9.25H2.5V3.625H4.64062V3H1.875V9.875H4.64062Z"
                    fill="#FA6262"
                  />
                </g>
              </svg>
              No
            </button>
          </div>
        </div>

        <div className="form-group">
          <label>Which model are you interested in purchasing?</label>
          <select
            value={feedback.interestedModel}
            onChange={(e) =>
              setFeedback((prev) => ({
                ...prev,
                interestedModel: e.target.value,
              }))
            }
            style={{width: '90%', padding: '10px', borderRadius: '10px', border: '1px solid #ccc', outline: 'none'}}
          >
            <option value="">Select Model</option>
            <option value="BE 6">BE 6</option>
            <option value="XEV 9e">XEV 9e</option>
            <option value="both">Both</option>
          </select>
        </div>

        <div className="form-group">
          <label>Our team will reach out for a free site visit. This is a consultation on charger installation feasibility at your location. Please provide alternate contact details for charger installation site visit</label>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
            <input
              type="text"
              value={feedback.alternateContactName}
              onChange={(e) =>
                setFeedback((prev) => ({
                  ...prev,
                  alternateContactName: e.target.value,
                }))
              }
              placeholder="Contact Name"
              style={{ flex: 1 }}
            />
            <input
              type="tel"
              value={feedback.alternateContactNumber}
              onChange={(e) =>
                setFeedback((prev) => ({
                  ...prev,
                  alternateContactNumber: e.target.value,
                }))
              }
              placeholder="Contact Number"
              style={{ flex: 1 }}
            />
          </div>
        </div>
      </div>

      <div className="next-button-container">
        <button className="next-button" onClick={handleSubmit}>
          Next
        </button>
      </div>
    </div>
  );
};

export default CustomerFeedback;
