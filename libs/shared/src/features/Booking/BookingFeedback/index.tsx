import { BookedAssetResp } from '../types';
import { ROLES } from '@/features/authentication/types';
import { Col, Row } from '@/React-Bootstrap';
import Image from 'next/image';
import EmptyStarIcon from '@/assets/images/vendor/feedback_start_empty.svg';
import RatedStarIcon from '@/assets/images/vendor/feedback_start_rated.svg';

interface IBookingFeedbackProps {
  bookingItem: BookedAssetResp;
}

const BookingFeedback = ({ bookingItem }: IBookingFeedbackProps) => {
  const { feedback, failureRemarks, failureReason } = bookingItem;

  if (failureRemarks || failureReason) {
    return (
      <div className="feedback-container">
        <div className="booking-detail-container" style={{ fontSize: '1.2rem', height: '50vh' }}>
          <h4>Booking Not Completed Reason</h4>
          <Row className="mb-3">
            <Col md={12}>
              <strong>Reason:</strong> {failureReason}
            </Col>
          </Row>
          {failureRemarks && (
            <Row>
              <Col md={12}>
                <strong>Additional Comments:</strong>
                <p>{failureRemarks}</p>
              </Col>
            </Row>
          )}
        </div>
      </div>
    );
  }

  if (!feedback) {
    return (
      <div className="feedback-container">
        <div className="booking-detail-container text-center justify-content-center" style={{ fontSize: '1.2rem', height: '50vh' }}>
          <p>No feedback available for this booking.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="feedback-container">
      <div className="booking-detail-container mb-4">
        <div className="feedback-content">
          {feedback.individualFeedback?.map((item, index) => (
            <Row key={index} className="mb-3">
              <Col md={6}>
                <strong>{item.question}</strong>
              </Col>
              <Col md={6}>
                <div className="star-rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} className="star-icon">
                      <Image
                        src={item.rating >= star ? RatedStarIcon : EmptyStarIcon}
                        alt={`Star ${star}`}
                        width={24}
                        height={24}
                      />
                    </span>
                  ))}
                </div>
              </Col>
            </Row>
          ))}

          {feedback.questions?.map((item, index) => (
            <Row key={index} className="mb-3">
              <Col md={6}>
                <strong>{item.question}</strong>
              </Col>
              <Col md={6}>{item.answer}</Col>
            </Row>
          ))}

          {feedback.remarks && (
            <Row className="mb-3">
              <Col md={12}>
                <strong>Customer Remarks:</strong>
                <p>{feedback.remarks}</p>
              </Col>
            </Row>
          )}
        </div>
      </div>

      {(
        <div className="booking-detail-container mb-4">
          <div className="feedback-content">
            <Row>
              <Col md={12}>
                <strong> Photos and videos from the customer</strong>
                <div className="feedback-images">
                  {(feedback.images || []).map((image, index) => (
                    <div key={index} className="feedback-image">
                      <Image
                        src={image.uploadUrl}
                        alt={`Feedback image ${index + 1}`}
                        width={200}
                        height={150}
                        objectFit="cover"
                      />
                    </div>
                  ))}
                  {feedback.images && feedback.images.length === 0 && (
                    <div className="feedback-image" style={{ fontSize: '1.2rem', height: '20vh', paddingTop: '10px' }}>No images available</div>
                  )}
                </div>
              </Col>
            </Row>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingFeedback;
