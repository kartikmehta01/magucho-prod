import { APPROVED } from "@/assets/images";
import "../index.scss";
import ImageWithPlaceholder from "@/elements/ImageWithPlaceholder";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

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
  const [isEndRide, setIsEndRide] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const handleClickOutside = (event: MouseEvent) => {
    if (ref.current && !ref.current.contains(event.target as Node)) {
      setIsEndRide(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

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
        Your ride begins now and will conclude at {time} on {date}. For any
        assistance during this time, please don't hesitate to reach out to the
        drive manager.
      </p>
      <button className="accept-button" onClick={() => setIsEndRide(true)}>
        End Drive
      </button>

      {isEndRide && (
        <div className="end-ride-container-wrapper">
          <div className="end-ride-container" ref={ref}>
            <h4>End Ride</h4>
            <div className="button-container">
              <button
                className="cancel-ride"
                onClick={() =>
                  router.push(
                    `/mobile-bookings/end-ride?bookingNumber=${bookingNumber}&driveComplete=false`
                  )
                }
              >
                Drive Incomplete
              </button>
              <button
                className="drive-complete"
                onClick={() =>
                  router.push(
                    `/mobile-bookings/end-ride?bookingNumber=${bookingNumber}&driveComplete=true`
                  )
                }
              >
                Drive Complete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
