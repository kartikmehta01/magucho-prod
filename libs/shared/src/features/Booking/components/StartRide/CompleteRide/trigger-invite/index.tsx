import { useState } from 'react';
import { useTriggerL2InviteMutation } from '../../../../../../store/apiServices/driveExperienceApi';
import './../../index.scss';

interface Props {
  onNext: () => void;
  onSkip: () => void;
  bookingNumber: string;
}

const TriggerInvite = ({ onNext, onSkip, bookingNumber }: Props) => {
  const [triggerL2Invite] = useTriggerL2InviteMutation();
  const [loading, setLoading] = useState(false);

  const handleInvite = async () => {
    setLoading(true);
    try {
      await triggerL2Invite(bookingNumber);
      onNext();
    } catch (error) {
      console.error('Failed to trigger invite:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="invite-container">
      <h2>Invite your friends and family</h2>
      <p>Would you like to invite your friends and family for the next level of experience?</p>
      <div className="next-button-container" style={{ marginTop: '10px' }}>
      <div className="accept-button-container">
        <button className="decline-button" onClick={onSkip}>
          Skip
        </button>
        <button className="accept-button" onClick={handleInvite} disabled={loading} >
          {loading ? 'Sending...' : 'Send Invite'}
        </button>
      </div>
      </div>
    </div>
  );
};

export default TriggerInvite;
