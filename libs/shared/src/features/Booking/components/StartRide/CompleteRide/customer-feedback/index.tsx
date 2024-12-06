import { useState } from 'react';
import { useSubmitFeedbackMutation } from '../../../../../../store/apiServices/driveExperienceApi';
import Image from 'next/image';
import EmptyStarIcon from '@/assets/images/vendor/feedback_start_empty.svg';
import RatedStarIcon from '@/assets/images/vendor/feedback_start_rated.svg';
import './../../index.scss';

interface Props {
  onNext: () => void;
  bookingNumber: string;
}

const VEHICLE_ATTRIBUTES = [
  { key: 'exteriorFront', label: 'Exterior Design - Front' },
  { key: 'exteriorRear', label: 'Exterior Design - Rear' },
  { key: 'interiorDesign', label: 'Interior Design & Colour' },
  { key: 'overallSize', label: 'Overall size of the vehicle' },
  { key: 'fitAndFinish', label: 'Fit & Finish' },
  { key: 'powerAndPickup', label: 'Power & Pickup' },
  { key: 'rideAndSuspension', label: 'Ride & Suspension' }
];

const CustomerFeedback = ({ onNext, bookingNumber }: Props) => {
  const [submitFeedback] = useSubmitFeedbackMutation();
  const [feedback, setFeedback] = useState({
    vehicleName: '',
    overallRating: 0,
    rangeAnxiety: null as boolean | null,
    attributes: Object.fromEntries(VEHICLE_ATTRIBUTES.map(attr => [attr.key, 0]))
  });

  const handleSubmit = async () => {
    const questions = [
      {
        key: 'vehicleName',
        question: 'Which vehicle do you currently drive?',
        answer: feedback.vehicleName
      },
      {
        key: 'overallRating',
        question: 'What is your overall rating for the vehicle?',
        answer: feedback.overallRating.toString()
      },
      {
        key: 'rangeAnxiety',
        question: 'Given the range, would you still feel range anxiety?',
        answer: feedback.rangeAnxiety === null ? '' : feedback.rangeAnxiety ? 'Yes' : 'No'
      },
      ...VEHICLE_ATTRIBUTES.map(attr => ({
        key: attr.key,
        question: attr.label,
        answer: feedback.attributes[attr.key].toString()
      }))
    ];

    await submitFeedback({
      bookingNumber,
      questions
    });

    onNext();
  };

  const renderStarRating = (value: number, onChange: (rating: number) => void) => (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className="star-btn"
          onClick={() => onChange(star)}
        >
          <Image
            src={value >= star ? RatedStarIcon : EmptyStarIcon}
            alt={`Star ${star}`}
            width={32}
            height={32}
          />
        </button>
      ))}
    </div>
  );

  return (
    <div className="feedback-container">
      <h2>Customer feedback</h2>
      <p>Please collect the following details from the customer</p>

      <div className="feedback-form">
        <div className="form-group">
          <label>Which vehicle do you currently drive?</label>
          <input
            type="text"
            value={feedback.vehicleName}
            onChange={(e) => setFeedback(prev => ({
              ...prev,
              vehicleName: e.target.value
            }))}
            placeholder="Vehicle name"
          />
        </div>

        <div className="form-group">
          <label>What is your overall rating for the vehicle?</label>
          {renderStarRating(feedback.overallRating, (rating) => setFeedback(prev => ({
            ...prev,
            overallRating: rating
          })))}
        </div>

        <div className="form-group">
          <label>Given the range, would you still feel range anxiety?</label>
          <div className="yes-no-buttons">
            <button
              className={feedback.rangeAnxiety === true ? 'selected' : ''}
              onClick={() => setFeedback(prev => ({
                ...prev,
                rangeAnxiety: true
              }))}
            >
              Yes
            </button>
            <button
              className={feedback.rangeAnxiety === false ? 'selected' : ''}
              onClick={() => setFeedback(prev => ({
                ...prev,
                rangeAnxiety: false
              }))}
            >
              No
            </button>
          </div>
        </div>

        {/* Add other rating sections */}
        <div className="form-group">
          <label>Please rate the vehicle attributes</label>
          
          <div className="attribute-rating">
            <label>Exterior Design - Front</label>
            {renderStarRating(feedback.attributes['exteriorFront'], (rating) => setFeedback(prev => ({
              ...prev,
              attributes: {
                ...prev.attributes,
                exteriorFront: rating
              }
            })))}
          </div>

          {/* Add other attributes similarly */}
        </div>
      </div>

      <button className="next-button" onClick={handleSubmit}>
        Next
      </button>
    </div>
  );
};

export default CustomerFeedback;
