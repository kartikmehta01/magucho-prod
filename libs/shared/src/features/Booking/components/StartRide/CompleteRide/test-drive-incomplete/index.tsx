import { useState } from "react";
import { useRouter } from "next/navigation";

export default function TestDriveIncomplete() {
  const [selectedReason, setSelectedReason] = useState("");
  const [otherReason, setOtherReason] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const reason = selectedReason === "other" ? otherReason : selectedReason;
    if (reason.length > 0) {
      router.push("/mobile-bookings");
    }
  };

  return (
    <div className="content">
      <h4 className="text-2xl font-bold mb-6">
        Please share the reasons for drive incompletion
      </h4>

      <form className="reason-list">
        {[
          { key: "breakdown", label: "Vehicle breakdown" },
          { key: "abrupt", label: "Customer ended the drive abruptly" },
          { key: "accident", label: "Vehicle accident" },
          { key: "traffic", label: "Vehicle stopped by traffic police" },
          { key: "other", label: "Other" },
        ].map(({ key, label }) => (
          <div
            className="list-item"
            onClick={() => setSelectedReason(label)}
            key={key}
          >
            <div className="radio-button">
              <div className={selectedReason === label ? "selected" : ""}></div>
            </div>
            <h3>{label}</h3>
          </div>
        ))}

        {/* Other reason text input */}
        {selectedReason === "Other" && (
          <textarea
            placeholder="Type here..."
            value={otherReason}
            onChange={(e) => setOtherReason(e.target.value)}
            className="w-full p-3 border rounded-lg mt-2"
            rows={4}
          />
        )}

        {/* Next button */}
        <div className="next-button-container">
          <button className="next-button" onClick={(e) => handleSubmit(e as any)}>
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}
