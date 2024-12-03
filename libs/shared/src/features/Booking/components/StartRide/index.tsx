"use client";

import { useState } from "react";

import { ROLES } from "@/features/authentication/types";
import withAuth from "hooks/withAuth";
import { useSearchParams, useRouter } from "next/navigation";
import { ARROWBACK, BACK, CLOSE } from "@/assets/images";
import ImageWithPlaceholder from "@/elements/ImageWithPlaceholder";
import "./index.scss";
import OtpScreen from "./otp-screen";
import UploadLicense from "./uplodad-license";
import TermsAndConditions from "./terms-and-conditions";

interface IStartDriveProps {
  role: ROLES;
}

const StartRideComponent = ({ role }: IStartDriveProps) => {
  const params = useSearchParams();
  const bookingNumber = params.get("bookingNumber");
  const [page, setPage] = useState<number>(1);
  const router = useRouter();
  const totalPages = 3;

  const handleBack = () => {
    if (page === 1) {
      router.back();
    } else {
      setPage((prev) => prev - 1);
    }
  };

  return (
    <div className="test-ride-container">
      <div className="icons">
        <div className="back-icon" onClick={() => handleBack()}>
          <ImageWithPlaceholder
            src={ARROWBACK}
            alt="back"
            width={24}
            height={24}
            className="back-icon"
            color="#000"
          />
        </div>
        <div className="close-icon" onClick={() => router.back()}>
          <ImageWithPlaceholder
            src={CLOSE}
            alt="close"
            width={24}
            height={24}
            className="close-icon"
            color="#000"
          />
        </div>
      </div>
      <div className="page-indicator">
        {Array.from({ length: totalPages }).map((_, index) => (
          <div
            key={index}
            className={`page-indicator-item ${index + 1 <= page ? "selected" : ""}`}
          ></div>
        ))}
      </div>
      {page === 1 && <OtpScreen />}
      {page === 2 && <UploadLicense />}
      {page === 3 && <TermsAndConditions />}


        <div className="next-button-container">
            {page !== 3 && (
          <button className="next-button" onClick={() => setPage((prev) => prev + 1)}>
            Next
          </button>
        )}
        {page === 3 && (
        <div className="accept-button-container">
            <button className="decline-button" onClick={() => handleBack()}>
                Decline
            </button>
          <button className="accept-button" onClick={() => router.back()}>
            Accept
          </button>
        </div>
        )}
      </div>
    </div>
  );
};

export default withAuth<IStartDriveProps>(StartRideComponent);
