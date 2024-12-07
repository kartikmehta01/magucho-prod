import { APPROVED } from "@/assets/images";
import "../index.scss";
import ImageWithPlaceholder from "@/elements/ImageWithPlaceholder";
import { useRouter } from "next/navigation";

export default function Success({ time, date, bookingNumber }: { time: string; date: string; bookingNumber: string }) {
  const router = useRouter();
  return (
    <div className="accept-container">
      <ImageWithPlaceholder
        src={APPROVED}
        alt="Success"
        width={100}
        height={100}
      />
      <h1>Have a good experience!</h1>
      <p className="success-description">
        Your ride begins now and will conclude at {time} on {date}. For
        any assistance during this time, please don't hesitate to reach out to
        the drive manager.
      </p>
      <button
        className="accept-button"
        onClick={() => router.push(`/mobile-bookings/end-ride?bookingNumber=${bookingNumber}&driveComplete=true`)}
      >
        End Drive
      </button>
    </div>
  );
}
