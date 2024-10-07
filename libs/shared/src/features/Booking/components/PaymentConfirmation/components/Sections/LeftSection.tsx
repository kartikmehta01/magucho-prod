import { BookingInfoType } from '@/features/Booking/types';
import { CALANDERTODAY } from '@/assets/images';
import { CheckAvailaibilityResp } from '@/features/AssetDetails/types';
import CustomImage from 'elements/ImageWithPlaceholder';
import { generateLabel } from '@/features/Booking/constant/static';
interface LeftSectionProps {
  availabilityResponse?: CheckAvailaibilityResp;
  currentBooking?: BookingInfoType;
  goBack: (edit?: boolean) => void;
  isEditable?: boolean;
}
const LeftSection = ({
  currentBooking,
  availabilityResponse,
  goBack,
  isEditable,
}: LeftSectionProps) => {
  return (
    <>
      {/* detail left */}
      {currentBooking ? (
        <>
          <div className="header-with-btn mb-3">
            <p className="title">Selected Dates</p>
            {isEditable && (
              <button
                className="btn btn-link edit-btn"
                onClick={() => goBack()}
              >
                Edit
              </button>
            )}
          </div>
          <div className="available">
            <CustomImage
              src={CALANDERTODAY}
              alt="Calender"
              width={17}
              height={17}
            />
            {generateLabel(currentBooking.startDate, currentBooking.endDate)}
          </div>
        </>
      ) : (
        availabilityResponse && (
          <>
            <div className="header-with-btn mb-3">
              <p className="title">Selected Dates</p>
              {isEditable && (
                <button
                  className="btn btn-link edit-btn"
                  onClick={() => goBack()}
                >
                  Edit
                </button>
              )}
            </div>
            <div className="available">
              <CustomImage
                src={CALANDERTODAY}
                alt="Calender"
                width={17}
                height={17}
              />
              {generateLabel(
                availabilityResponse.startDate,
                availabilityResponse.endDate,
              )}
            </div>
          </>
        )
      )}
      {/* End left */}
    </>
  );
};

export default LeftSection;
