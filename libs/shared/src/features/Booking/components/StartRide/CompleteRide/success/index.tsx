import { APPROVED } from "@/assets/images";
import ImageWithPlaceholder from "@/elements/ImageWithPlaceholder";
import { useRouter } from "next/navigation";

export default function Success({
  time,
  date,
  bookingNumber,
}: {
  time: string;
  date: string;
  bookingNumber: string;
}) {
  const router = useRouter();
  return (
    <div className="accept-container">
      <ImageWithPlaceholder
        src={APPROVED}
        alt="Success"
        width={100}
        height={100}
      />
      <h1>Thank you</h1>
      <p className="success-description">
        Your ride has successfully completed at {time} on {date}. For any
        assistance during this time, please don't hesitate to reach out to the
        drive manager.
      </p>
    </div>
  );
}
