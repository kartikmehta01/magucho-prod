import { BookedAssetResp, BookingStatus } from '@/features/Booking/types';
import BookedDetailCardHeader from '../BookedDetailCardHeader';
import BookingDetailsActions from '@/features/Booking/BookingInfo/ActionButtons/BookingActions';
import { generateLabel } from '@/features/Booking/constant/static';
import { isBookingStartDateTodayOrAfter } from 'lib/helper/functional';
import { AssestTypes } from '@/types';
import { useCallback } from 'react';
interface IBookedDetailCard {
  bookedAsset: BookedAssetResp;
  refetchBookingDetails: () => void;
}
export default function BookedDetailCard({
  bookedAsset,
  refetchBookingDetails,
}: IBookedDetailCard) {
  const BookingDetailsActionsComponent = useCallback(
    (status: BookingStatus | string) => {
      switch (status) {
        case BookingStatus.COMPLETED:
          return bookedAsset?.assetType === AssestTypes.EXPERIENCE
            ? false
            : true;
        case BookingStatus.CONFIRMED:
          return isBookingStartDateTodayOrAfter(
            bookedAsset?.schedule?.startDate as string,
          );
        case BookingStatus.STARTED:
        case BookingStatus.NO_SHOW:
          return true;
        default:
      }
    },
    [bookedAsset?.assetType, bookedAsset?.schedule?.startDate],
  );
  return (
    <div className="vendor-mobile-inner vendor-booking-detail">
      <div className="list-detail">
        <BookedDetailCardHeader
          assetName={bookedAsset.assetName}
          schedule={bookedAsset.schedule}
          status={bookedAsset.status}
          typeOfAsset={bookedAsset.assetType}
          pickupTime={bookedAsset.pickupTime}
        />
        <ul className="disc-list">
          <li>Booking Number: {bookedAsset.bookingNumber}</li>
          <li>Contact Name(Reserved By): {bookedAsset.secretaryName || bookedAsset.billingFirstName}</li>
          <li>
            Contact Number(Reserved By): <span style={{color: 'blue', cursor: 'pointer', textDecoration: 'underline'}} onClick={() => {
              window.open(`tel:${bookedAsset.secretaryPhone || bookedAsset.contactNumber}`, '_blank');
            }}>{bookedAsset.secretaryPhone || bookedAsset.contactNumber}</span>
          </li>

          <hr className="grey-divider" />

          {bookedAsset.deliveryDetails && (
            <>
              <li><span style={{fontWeight: 'bold'}}>Delivery Address:</span> {bookedAsset.deliveryDetails.address}</li>
              {bookedAsset.deliveryDetails.deliveryLatitude && bookedAsset.deliveryDetails.deliveryLongitude && (
                <a 
                  style={{color: 'blue', cursor: 'pointer', textDecoration: 'underline'}}
                  href={`https://www.google.com/maps/search/?api=1&query=${bookedAsset.deliveryDetails.deliveryLatitude},${bookedAsset.deliveryDetails.deliveryLongitude}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  View on Map
                </a>
              )}
              <hr className="grey-divider" />
            </>
          )}

          <li>
            Guest Name: {bookedAsset.billingFirstName}{' '}
            {bookedAsset.billingLastName}
          </li>
          {bookedAsset.comment && <li>Remarks: {bookedAsset.comment}</li>}
          <li>
            Guest Email:{' '}
            <a href={`mailto:${bookedAsset.email}`} title="Email">
              {bookedAsset.email}
            </a>
          </li>
          <li>Guest Phone: {bookedAsset.contactNumber}</li>

          <li>Date of booking: {generateLabel(bookedAsset.bookingDate)}</li>
          {bookedAsset.options.map((item, index) => (
            <li key={index}>
              Number of ({item.name}): {item.quantity}
            </li>
          ))}
          {/* <li className="text-green">Marked Present at : 10:05 AM</li>
          <li className="text-green">Session Ended at : 11:10 AM</li> */}
        </ul>
      </div>
      {BookingDetailsActionsComponent(bookedAsset.status) && (
        <BookingDetailsActions
          className="w-100"
          status={bookedAsset.status}
          bookingId={bookedAsset.id}
          setRefetch={refetchBookingDetails}
          assetType={bookedAsset.assetType}
        />
      )}
    </div>
  );
}
