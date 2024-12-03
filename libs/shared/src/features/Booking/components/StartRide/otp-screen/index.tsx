import "../index.scss";
import { useState } from "react";

export default function OtpScreen() {   
    const handleResendOtp = () => {
        console.log("Resend OTP");
    }

    const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
    const [currentIndex, setCurrentIndex] = useState(0);

    const handleOtpChange = (index: number, value: string) => {
        if(value!='' && (value<'0' || value>'9')){
            return;
        }
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (value && index < 5) {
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
                    {Array.from({ length: 6 }).map((_, index) => (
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
                <div className="resend-otp-container">
                    <span>Didn't receive the OTP?</span>{" "}
                    <span className="resend-otp-button" onClick={handleResendOtp}>
                        Resend
                    </span>
                </div>
            </div>
        </div>
    );
}
