"use client";

import { useState, useEffect } from "react";

import { ROLES } from "@/features/authentication/types";
import withAuth from "hooks/withAuth";
import { useSearchParams, useRouter } from "next/navigation";
import { ARROWBACK, BACK, CLOSE } from "@/assets/images";
import ImageWithPlaceholder from "@/elements/ImageWithPlaceholder";
import "./index.scss";
import PickupVehicle from "./pickup-vehicle";
import VehicleChecklist from "./vehicle-checklist";
import OtpScreen from "./otp-screen";
import UploadLicense from "./uplodad-license";
import TermsAndConditions from "./terms-and-conditions";
import Success from "./success";
import { useInitializeMutation, useGetBybookingNumberQuery, useUpdateStatusMutation, DriveExperience } from '../../../../store/apiServices/driveExperienceApi';
import moment from "moment";
import React, { createContext, useContext} from 'react';
import UploadCarImages from "./upload-car-images";
import CheckInSuccess from "./CheckInCompleted";
import StartDriveSuccess from "./StartForRide";
import StartForRide from "./StartForRide";
interface IStartDriveProps {
  role: ROLES;
}

// Create a context for the image URL
const ImageContext = createContext<{ imageUrl: string | null; setImageUrl: (url: string | null) => void } | undefined>(undefined);

// Custom hook to use the ImageContext
export const useImageContext = () => {
  const context = useContext(ImageContext);
  if (context === undefined) {
    throw new Error('useImageContext must be used within an ImageProvider');
  }
  return context;
};


const StartRideComponent = ({ role }: IStartDriveProps) => {
  const params = useSearchParams();
  const bookingNumber = params.get("bookingNumber");
  const [page, setPage] = useState<number>(0);
  const router = useRouter();
  const totalPages = 8;
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [bookingCompletionDateTime, setBookingCompletionDateTime] = useState<Date>(new Date());
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const [initialize] = useInitializeMutation();
  const [updateStatus] = useUpdateStatusMutation();
  const { data: driveExperience } = useGetBybookingNumberQuery(bookingNumber || '', {
    skip: !bookingNumber
  });

  useEffect(() => {
    if (bookingNumber) {
      initialize(bookingNumber);
    }
  }, [bookingNumber]);
  
  useEffect(() => {
   
    // console.log('driveExperience1', driveExperience);

    if (driveExperience && 'data' in driveExperience) {
      const driveExperienceData = driveExperience.data as DriveExperience;
  
      if(driveExperienceData.termsAccepted){
        console.log('driveExperienceData.termsAccepted', driveExperienceData.termsAccepted);
        setPage(9);
        setIsSuccess(true);

      }else if(driveExperienceData.drivingLicenseUrl != null){
        setPage(8);
      }
      else if(driveExperienceData?.isOtpVerified){
        setPage(7);
      }
      else if (driveExperienceData?.reachedDriveLocation) {
        setPage(6);
      }
      else if (driveExperienceData?.startedForDriveLocation) {
        setPage(5);
      }
      else if (driveExperienceData?.vehicleImages!=null) {
        setPage(4);
      }
      else if (driveExperienceData?.vehicleChecklist?.questions?.length > 0) {
        setPage(3);
      }
      else if (driveExperienceData?.checkinTime != null) {

        setPage(2);
      }
      else{
        setPage(1);
      }
      setImageUrl((driveExperience.data as DriveExperience).drivingLicenseUrl || null);
      console.log('imageUrl', (driveExperience.data as DriveExperience).drivingLicenseUrl);
    }
    if (driveExperience && 'data' in driveExperience && (driveExperience.data as DriveExperience).status === 'STARTED') {
      setIsSuccess(true);
      // 90 minutes from drive started at
      const driveStartedAt = (driveExperience.data as DriveExperience).driveStartedAt;
      console.log('driveStartedAt', driveStartedAt);
      const driveCompletedAt = moment(driveStartedAt).add(90, 'minutes').toDate();
      setBookingCompletionDateTime(driveCompletedAt);
    }
  }, [driveExperience]);

  const handleBack = () => {
    if (page === 1) {
      router.back();
    } else {
      setPage((prev) => prev - 1);
    }
  };

  const handleReject = () => {
    console.log('reject');
  }


  const handleSuccess = async () => {
    if (bookingNumber) {
      await updateStatus({ bookingNumber, status: 'STARTED' });
      setIsSuccess(true);
    }
  };

  const handleNext = () => {
    setPage((prev) => prev + 1);
  }

  return (
    <ImageContext.Provider value={{ imageUrl, setImageUrl }}>
    <div className="test-ride-container">
      <div className="icons">

        
        <div className="close-icon">
         { page !== 0 && <ImageWithPlaceholder
            src={CLOSE}
            alt="close"
            width={24}
            height={24}
            className="close-icon"
            color="#000"
            onClick={() => router.push('/mobile-bookings')}
          />}
        </div>
      </div>
      {!isSuccess && page !== 0 && (
        <div className="page-indicator">
          {Array.from({ length: totalPages }).map((_, index) => (
            <div
              key={index}
              className={`page-indicator-item ${index + 1 <= page ? "selected" : ""}`}
            ></div>
          ))}
        </div>
      )}
        {page === 1 && <PickupVehicle onNext={handleNext} onBack={handleBack}/>}
            {page === 2 && (
              <VehicleChecklist
                onNext={handleNext}
                onBack={handleBack}
                bookingNumber={bookingNumber || ""}
              />
            )}
             {page === 3 && <UploadCarImages onNext={handleNext} />}

             {page === 4 && <CheckInSuccess onNext={handleNext} onBack={handleBack} />}
             {page===5 && <StartForRide onNext={handleNext} onBack={handleBack}/>}

            {page === 6 && <OtpScreen onNext={handleNext} />}
            {page === 7 && <UploadLicense onNext={handleNext} />}
            {page === 8 && (
              <TermsAndConditions onNext={handleSuccess} onReject={handleBack} />
            )}
      {!isSuccess ? (
        <div className="next-button-container">
          {/* {page !== 3 && (
            <button
              className="next-button"
              onClick={() => setPage((prev) => prev + 1)}
            >
              Next
            </button>
          )} */}
          {/* {page === 3 && (
            <div className="accept-button-container">
              <button className="decline-button" onClick={() => handleBack()}>
                Decline
              </button>
              <button
                className="accept-button"
                onClick={handleSuccess}
              >
                Accept
              </button>
            </div>
          )} */}
        </div>
      ) : (
        <Success
          time={bookingCompletionDateTime?.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
          })}
          date={bookingCompletionDateTime?.toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
          bookingNumber={bookingNumber || ''}
        />
      )}
    </div>
    </ImageContext.Provider>
  );
};

export default withAuth<IStartDriveProps>(StartRideComponent);
