import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useAcceptTermsMutation } from '../../../../../store/apiServices/driveExperienceApi';
import { showToast } from "@/toast";

export default function TermsAndConditions(
  {
    onNext,
    onReject
  }: {
    onNext: () => void,
    onReject: () => void
  }
) {
  const params = useSearchParams();
  const bookingNumber = params.get("bookingNumber");
  const [acceptTerms] = useAcceptTermsMutation();

  const handleAcceptTerms = async () => {
    if (bookingNumber) {
      try {
        const response = await acceptTerms(bookingNumber);
        if ('data' in response) {
          onNext();
        } else {
          showToast('Something went wrong', 'error');
        }
      } catch (error) {
        console.error('Failed to accept terms:', error);
      }
    }
  };

  return (
    <div className="terms-and-conditions-container">
      <div className="content">
        <h1>Terms and Conditions</h1>
        <p>
          Before proceeding to click on the “ACCEPT” button, please carefully
          read and accept our{" "}
          <Link href="https://magucho.com/terms-and-conditions.html" target="_blank" style={{ fontWeight: 600, color: "#000" }}>
            Terms{" "}
          </Link>{" "}
          and{" "}
          <Link href="https://magucho.com/privacy-policy.html" target="_blank" style={{ fontWeight: 600, color: "#000" }}>
            Privacy Policy
          </Link>{" "}
          If you do not agree to abide by these terms and policies, please do
          not proceed with the onboarding flow.
        </p>
        <div className="next-button-container">
          <div className="accept-button-container">
            <Link href="/mobile-bookings" className="decline-button" onClick={onReject}>
              Decline
            </Link>
            <button
              className="accept-button"
              onClick={handleAcceptTerms}
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
