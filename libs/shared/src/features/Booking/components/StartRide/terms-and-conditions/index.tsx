import Link from "next/link";

export default function TermsAndConditions() {
  return (
    <div className="terms-and-conditions-container">
      <div className="content">
        <h1>Terms and Conditions</h1>
        <p>
          Before proceeding to click on the “ACCEPT” button, please carefully
          read and accept our{" "}
          <Link href="/terms-and-conditions" style={{ fontWeight: 600, color: "#000" }}>
            Terms{" "}
          </Link>{" "}
          and{" "}
          <Link href="/privacy-policy" style={{ fontWeight: 600, color: "#000" }}>
            Privacy Policy
          </Link>{" "}
          If you do not agree to abide by these terms and policies, please do
          not proceed with the onboarding flow.
        </p>
      </div>
    </div>
  );
}
