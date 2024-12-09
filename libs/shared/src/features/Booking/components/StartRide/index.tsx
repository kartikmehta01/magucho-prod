"use client";

import { useState, useEffect } from "react";

import { ROLES } from "@/features/authentication/types";
import withAuth from "hooks/withAuth";
import { useSearchParams, useRouter } from "next/navigation";
import { ARROWBACK, BACK, CLOSE } from "@/assets/images";
import ImageWithPlaceholder from "@/elements/ImageWithPlaceholder";
import "./index.scss";
import OtpScreen from "./otp-screen";
import UploadLicense from "./uplodad-license";
import TermsAndConditions from "./terms-and-conditions";
import Success from "./success";
import { useInitializeMutation, useGetBybookingNumberQuery, useUpdateStatusMutation, DriveExperience } from '../../../../store/apiServices/driveExperienceApi';
import moment from "moment";
import React, { createContext, useContext} from 'react';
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
  const [page, setPage] = useState<number>(1);
  const router = useRouter();
  const totalPages = 3;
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
    console.log('driveExperience', driveExperience);
    if (driveExperience && 'data' in driveExperience) {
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

          <div className="back-icon" >
          {!isSuccess && (
            <ImageWithPlaceholder
              src={ARROWBACK}
              alt="back"
              width={24}
              height={24}
              className="back-icon"
              color="#000"
              onClick={() => handleBack()}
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
            onClick={() => router.push('/mobile-bookings')}
          />
        </div>
      </div>
      {!isSuccess && (
        <div className="page-indicator">
          {Array.from({ length: totalPages }).map((_, index) => (
            <div
              key={index}
              className={`page-indicator-item ${index + 1 <= page ? "selected" : ""}`}
            ></div>
          ))}
        </div>
      )}

      {page === 1 && !isSuccess && <OtpScreen onNext={handleNext}/>}
      {page === 2 && !isSuccess && <UploadLicense onNext={handleNext}/>}
      {page === 3 && !isSuccess && <TermsAndConditions onNext={handleSuccess} onReject={handleReject}/>}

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
