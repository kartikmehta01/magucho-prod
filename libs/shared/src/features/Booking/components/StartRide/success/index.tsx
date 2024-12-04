import { APPROVED } from "@/assets/images";
import "../index.scss";
import ImageWithPlaceholder from "@/elements/ImageWithPlaceholder";

export default function Success({ time, date }: { time: string; date: string }) {
  return (
    <div className="accept-container">
      <ImageWithPlaceholder
        src={APPROVED}
        alt="Success"
        width={100}
        height={100}
      />
      <h1>Thank you!</h1>
      <p className="success-description">
        Your ride begins now and will conclude at {time} on {date}. For
        any assistance during this time, please don't hesitate to reach out to
        the drive manager.
      </p>
      <button className="accept-button">End Drive</button>
    </div>
  );
}
