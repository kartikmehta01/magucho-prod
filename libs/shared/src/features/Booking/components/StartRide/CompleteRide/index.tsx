"use client";

import { useState } from "react";
import { ROLES } from "@/features/authentication/types";
import withAuth from "hooks/withAuth";
import { useSearchParams, useRouter } from "next/navigation";
import { ARROWBACK, CLOSE } from "@/assets/images";
import ImageWithPlaceholder from "@/elements/ImageWithPlaceholder";
import './../index.scss';
import { useGetBybookingNumberQuery, useUpdateStatusMutation } from '../../../../../store/apiServices/driveExperienceApi';
import CustomerFeedback from './customer-feedback';
import UploadCustomerImages from './upload-customer-images';
import ReferralMessage from './referral-message';

interface ICompleteRideProps {
    role: ROLES;
}

const CompleteRideComponent = ({ role }: ICompleteRideProps) => {
    const params = useSearchParams();
    const router = useRouter();
    const bookingNumber = params.get("bookingNumber");
    const driveComplete = params.get("driveComplete") === "true";
    const [currentStep, setCurrentStep] = useState<'confirmation' | 'images' | 'feedback' | 'referral' | 'success'>(
        'confirmation'
    );

    const [updateStatus] = useUpdateStatusMutation();
    const { data: driveExperience } = useGetBybookingNumberQuery(bookingNumber || '', {
        skip: !bookingNumber
    });

    const handleBack = () => {
        if (currentStep === 'confirmation') {
            router.back();
        } else {
            setCurrentStep('confirmation');
        }
    };

    const handleComplete = async () => {
        if (bookingNumber) {
            if (driveComplete) {
                // If completing the ride, move to next steps
                setCurrentStep('images');
            } else {
                // If marking as incomplete, update status directly
                await updateStatus({
                    bookingNumber,
                    status: 'INCOMPLETE'
                });
                setCurrentStep('success');
            }
        }
    };

    const handleNextStep = () => {
        switch (currentStep) {
            case 'images':
                // If images were skipped, skip referral (consent) screen too
                if (!driveExperience?.customerMedia?.images?.length) {
                    setCurrentStep('feedback');
                } else {
                    setCurrentStep('feedback');
                }
                break;
            case 'feedback':
                // Only show referral screen if images were uploaded
                if (driveExperience?.customerMedia?.images?.length) {
                    setCurrentStep('referral');
                } else {
                    handleFinalComplete();
                }
                break;
            case 'referral':
                handleFinalComplete();
                break;
        }
    };

    const handleFinalComplete = async () => {
        if (bookingNumber) {
            await updateStatus({
                bookingNumber,
                status: 'COMPLETED'
            });
            setCurrentStep('success');
        }
    };

    const renderStep = () => {
        switch (currentStep) {
            case 'confirmation':
                return (
                    <div className="content">
                        <h2>{driveComplete ? "Complete Ride" : "Incomplete Ride"}</h2>
                        <p>Are you sure you want to {driveComplete ? "complete" : "mark as incomplete"} this ride?</p>

                        <div className="next-button-container">
                            <button
                                className="decline-button"
                                onClick={handleBack}
                            >
                                Cancel
                            </button>
                            <button
                                className="next-button"
                                onClick={handleComplete}
                            >
                                {driveComplete ? 'Complete' : 'Mark as Incomplete'}
                            </button>
                        </div>
                    </div>
                );
            case 'images':
                return <UploadCustomerImages onNext={handleNextStep} bookingNumber={bookingNumber || ''} />;
            case 'feedback':
                return <CustomerFeedback onNext={handleNextStep} bookingNumber={bookingNumber || ''} />;
            case 'referral':
                return <ReferralMessage onNext={handleNextStep} bookingNumber={bookingNumber || ''} />;
            case 'success':
                return (
                    <div className="success-message">
                        <h3>Ride {driveComplete ? "Completed" : "Marked as Incomplete"} Successfully</h3>
                        <button className="next-button" onClick={() => router.back()}>
                            Back to Bookings
                        </button>
                    </div>
                );
        }
    };

    return (
        <div className="test-ride-container">
            <div className="icons">
                <div className="back-icon">
                    {currentStep !== 'success' && (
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
                        onClick={() => router.back()}
                    />
                </div>
            </div>

            {renderStep()}
        </div>
    );
};

export default withAuth<ICompleteRideProps>(CompleteRideComponent);
