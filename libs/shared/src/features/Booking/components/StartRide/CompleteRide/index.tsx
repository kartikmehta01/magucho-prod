"use client";

import { useEffect, useState } from "react";
import { ROLES } from "@/features/authentication/types";
import withAuth from "hooks/withAuth";
import { useSearchParams, useRouter } from "next/navigation";
import { ARROWBACK, CLOSE } from "@/assets/images";
import ImageWithPlaceholder from "@/elements/ImageWithPlaceholder";
import "./../index.scss";
import {
    DriveExperience,
  useGetBybookingNumberQuery,
  useUpdateStatusMutation,
} from "../../../../../store/apiServices/driveExperienceApi";
import CustomerFeedback from "./customer-feedback";
import UploadCustomerImages from "./upload-customer-images";
import ReferralMessage from "./referral-message";
import Consent from "./consent";
import Success from "./success";
import TestDriveIncomplete from "./test-drive-incomplete";
import TriggerInvite from "./trigger-invite";
import DriveAudioRecording from "./drive-audio-recording";

interface ICompleteRideProps {
  role: ROLES;
}

const CompleteRideComponent = ({ role }: ICompleteRideProps) => {
  const params = useSearchParams();
  const router = useRouter();
  const bookingNumber = params.get("bookingNumber");
  const [skippedImages, setSkippedImages] = useState(false);
  const driveComplete = params.get("driveComplete") === "true";
  const [currentStep, setCurrentStep] = useState<
    "confirmation" | "consent" | "images" | "feedback" | "voice-feedback" | "trigger-invite"| "referral" | "success"
  >("images");

  const [incompleteStep, setIncompleteStep] = useState<
    "confirmation" | "incomplete"
  >("confirmation");

  const mapOfSteps = [
    "images",
    "consent",
    "feedback",
    "voice-feedback",
    "trigger-invite",
    // "referral",
    "success",
  ];

  const [updateStatus] = useUpdateStatusMutation();
  const [driveExperience, setDriveExperience] = useState<DriveExperience | null>(null);
  const { data: driveExperienceData } = useGetBybookingNumberQuery(bookingNumber || "", {
    skip: !bookingNumber
  });

  useEffect(() => {
    console.log(currentStep);
    // Update drive experience when data changes
    if (bookingNumber && driveExperienceData && 'data' in driveExperienceData) {
      setDriveExperience(driveExperienceData.data as DriveExperience);
    }
  }, [currentStep, driveExperienceData, bookingNumber]);

  const handleBack = () => {
    if (currentStep === "images") {
      router.back();
    } else {
      const prevStep =
        mapOfSteps[mapOfSteps.findIndex((step) => step === currentStep) - 1];
      setCurrentStep(prevStep as any);
      if (prevStep === "consent" && skippedImages) {
        setCurrentStep("images");
        setSkippedImages(false);
      }
    }
  };

  const handleComplete = async () => {
    if (bookingNumber) {
      if (driveComplete) {
        handleNextStep();
      } else {
        setIncompleteStep("incomplete");
      }
    }
  };

  const handleNextStep = () => {
    setCurrentStep(
      mapOfSteps[
        mapOfSteps.findIndex((step) => step === currentStep) + 1
      ] as any
    );
  };

  const handleFinalComplete = async () => {
    if (bookingNumber) {
      await updateStatus({
        bookingNumber,
        status: "COMPLETED",
      });
      setCurrentStep("success");
    }
  };

  const renderCompleteStep = () => {
    switch (currentStep) {
      case "confirmation":
        return (
          <div className="content">
            <h2>{driveComplete ? "Complete Ride" : "Incomplete Ride"}</h2>
            <p>
              Are you sure you want to{" "}
              {driveComplete ? "complete" : "mark as incomplete"} this ride?
            </p>

            <div className="next-button-container">
              <div className="accept-button-container">
                <button className="decline-button" onClick={handleBack}>
                  Cancel
                </button>
                <button className="accept-button" onClick={handleComplete}>
                  {driveComplete ? "Complete" : "Mark as Incomplete"}
                </button>
              </div>
            </div>
          </div>
        );
      case "consent":
        return (
          <Consent
            onNext={handleNextStep}
            bookingNumber={bookingNumber || ""}
            bookingDriveExperience={driveExperience}
          />
        );
      case "images":
        return (
          <UploadCustomerImages
            onNext={handleNextStep}
            onSkip={() => {
              setSkippedImages(true);
              setCurrentStep(
                mapOfSteps[
                  mapOfSteps.findIndex((step) => step === currentStep) + 2
                ] as any
              );
            }}
            bookingNumber={bookingNumber || ""}
            bookingDriveExperience={driveExperience || ({} as DriveExperience)}
          />
        );
      case "feedback":
        return (
          <CustomerFeedback
            onNext={handleNextStep}
            bookingNumber={bookingNumber || ""}
            bookingDriveExperience={driveExperience}
          />
        );
      case 'voice-feedback':
        return (
          <DriveAudioRecording
            onNext={handleNextStep}
            bookingNumber={bookingNumber || ""}
          />
        );
    
      case "success":
        return (
          <Success
            time={new Date().toLocaleTimeString()}
            date={new Date().toLocaleDateString()}
            bookingNumber={bookingNumber || ""}
          />
        );
      case "trigger-invite":
        return (
          <TriggerInvite
            onNext={handleNextStep}
            onSkip={handleNextStep}
            bookingNumber={bookingNumber || ""}
          />
        );
        case "referral":
          return (
            <ReferralMessage
              onNext={handleNextStep}
              bookingNumber={bookingNumber || ""}
            />
          );
  
    }
  };

  const renderIncompleteStep = () => {
    // switch (incompleteStep) {
    //   // case "confirmation":
    //   //   return (
    //   //     <div className="content">
    //   //       <h2>{driveComplete ? "Complete Ride" : "Incomplete Ride"}</h2>
    //   //       <p>
    //   //         Are you sure you want to{" "}
    //   //         {driveComplete ? "complete" : "mark as incomplete"} this ride?
    //   //       </p>

    //   //       <div className="next-button-container">
    //   //         <div className="accept-button-container">
    //   //           <button className="decline-button" onClick={handleBack}>
    //   //             Cancel
    //   //           </button>
    //   //           <button className="accept-button" onClick={handleComplete}>
    //   //             {driveComplete ? "Complete" : "Incomplete"}
    //   //           </button>
    //   //         </div>
    //   //       </div>
    //   //     </div>
    //   //   );
    //   case "incomplete":
        return <TestDriveIncomplete />;
  };

  return (
    <div className="test-ride-container">
      <div className="icons">
        <div className="back-icon">
          {currentStep !== "success" && (
            <ImageWithPlaceholder
              src={ARROWBACK}
              alt="back"
              width={24}
              height={24}
              className="back-icon"
              color="#000"
              onClick={handleBack}
            />
          )}
        </div>
        <div className="close-icon">
          <ImageWithPlaceholder
            src={CLOSE}
            alt="close"
            width={24}
            height={24}
            className="close-icon"
            color="#000"
            onClick={() => router.push(`/mobile-bookings`)}
          />
        </div>
      </div>

      {currentStep !== "success" && driveComplete && (
        <div className="page-indicator">
          {Array.from({ length: mapOfSteps.length }).map((_, index) => (
            <div
              key={index}
              className={`page-indicator-item ${index <= mapOfSteps.findIndex((step) => step === currentStep) ? "selected" : ""}`}
            ></div>
          ))}
        </div>
      )}

      {driveComplete && renderCompleteStep()}
      {!driveComplete && renderIncompleteStep()}
    </div>
  );
};

export default withAuth<ICompleteRideProps>(CompleteRideComponent);
