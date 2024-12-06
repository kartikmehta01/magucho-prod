import "../index.scss";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useVerifyOTPMutation, useResendOTPMutation } from '../../../../../store/apiServices/driveExperienceApi';

export default function OtpScreen(
    {
        onNext
    }: {
        onNext: () => void
    }
) {   
    const params = useSearchParams();
    const bookingNumber = params.get("bookingNumber");
    const [verifyOTP] = useVerifyOTPMutation();
    const [resendOTP] = useResendOTPMutation();
    const [otp, setOtp] = useState<string[]>(Array(4).fill(''));
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleVerifyOtp = async () => {
        if (bookingNumber) {
            if (otp.join('') === '' || otp.join('').length < 4) {
                setError('Please enter a valid OTP');
                return;
            }
            try {
                setIsLoading(true);
                const response = await verifyOTP({ 
                    bookingNumber, 
                    otp: otp.join('') 
                });
                if ('data' in response) {
                    onNext();
                } else {
                    setError('Invalid OTP');
                }
            } catch (error) {
                setError('Invalid OTP');
            } finally {
                setIsLoading(false);
            }

        }
    };

    const handleResendOtp = async () => {
        if (bookingNumber) {
            await resendOTP(bookingNumber);
        }
    }

    const handleOtpChange = (index: number, value: string) => {
        if(value!='' && (value<'0' || value>'9')){
            return;
        }
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (value && index < 3) {
            const nextInput = document.querySelector<HTMLInputElement>(`input[data-index="${index + 1}"]`);
            if (nextInput) {
                nextInput.focus();
                setCurrentIndex(index + 1);
            }
        }
        else if (!value && index > 0) {
            const prevInput = document.querySelector<HTMLInputElement>(`input[data-index="${index - 1}"]`);
            if (prevInput) {
                prevInput.focus();
                setCurrentIndex(index - 1);
            }
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === 'Backspace' && index > 0 && !otp[index]) {
            e.preventDefault();
            const prevInput = document.querySelector<HTMLInputElement>(`input[data-index="${index - 1}"]`);
            prevInput?.focus();
        }
    }

    return (
        <div className="otp-screen">
            <div className="content">
                <h1>Enter the OTP</h1>
                <p>
                    Please enter the OTP received on your registered mobile number to
                    proceed.
                </p>
                <div className="otp-input-container">
                    {Array.from({ length: 4 }).map((_, index) => (
                        <input
                            key={index}
                            type="text"
                            maxLength={1}
                            className="otp-input"
                            data-index={index}
                            value={otp[index]}
                            onChange={(e) => handleOtpChange(index, e.target.value)}
                            onFocus={() => setCurrentIndex(index)}
                            onKeyDown={(e) => handleKeyDown(e, index)}
                        />
                    ))}
                </div>
                {error && <div className="error-message" style={{ color: 'red', fontSize: '14px' }}>{error}</div>}
                <div className="resend-otp-container">
                    <span>Didn't receive the OTP?</span>{" "}
                    <span className="resend-otp-button" onClick={handleResendOtp}>
                        Resend
                    </span>
                </div>
            </div>
            <div className="next-button-container">
                <button
                    className="next-button"
                    onClick={handleVerifyOtp}
                    disabled={isLoading}
                >
                    {isLoading ? 'Verifying...' : 'Next'}
                </button>
            </div>
        </div>
    );
}
