import { useState } from 'react';
import { 
  useUpdateMediaConsentMutation,
  useUpdateSocialMediaHandlesMutation 
} from '../../../../../../store/apiServices/driveExperienceApi';
import './../../index.scss';

interface Props {
  onNext: () => void;
  bookingNumber: string;
}

const ReferralMessage = ({ onNext, bookingNumber }: Props) => {
  const [consent, setConsent] = useState({
    socialMedia: false,
    promotionalMaterial: false
  });

  const [handles, setHandles] = useState({
    instagram: '',
    facebook: '',
    linkedin: ''
  });

  const [updateMediaConsent] = useUpdateMediaConsentMutation();
  const [updateSocialHandles] = useUpdateSocialMediaHandlesMutation();

  const handleSubmit = async () => {
    await updateMediaConsent({
      bookingNumber,
      socialMedia: consent.socialMedia,
      promotionalMaterial: consent.promotionalMaterial
    });

    const formattedHandles = Object.entries(handles)
      .filter(([_, value]) => value)
      .map(([network, handle]) => ({
        network: network.toUpperCase(),
        handle
      }));

    if (formattedHandles.length > 0) {
      await updateSocialHandles({
        bookingNumber,
        handles: formattedHandles
      });
    }

    onNext();
  };

  return (
    <div className="referral-container">
      <h2>Consent for Media Usage</h2>
      <p>I hereby provide my consent to Mahindra Electric Automobile Ltd. for the following purposes:</p>

      <div className="consent-options">
        <div className="consent-item">
          <label>Social Media and Communication Channels</label>
          <div className="toggle-switch">
            <input
              type="checkbox"
              checked={consent.socialMedia}
              onChange={(e) => setConsent(prev => ({
                ...prev,
                socialMedia: e.target.checked
              }))}
            />
          </div>
          <p>To use my image/video on Mahindra's official social media accounts and other communication platforms.</p>
        </div>

        <div className="consent-item">
          <label>Promotional Content</label>
          <div className="toggle-switch">
            <input
              type="checkbox"
              checked={consent.promotionalMaterial}
              onChange={(e) => setConsent(prev => ({
                ...prev,
                promotionalMaterial: e.target.checked
              }))}
            />
          </div>
          <p>To use my image/video in promotional materials, advertisements, and campaigns for Mahindra Electric.</p>
        </div>
      </div>

      <div className="social-handles">
        <h3>Please share your social media handles</h3>
        
        <div className="handle-inputs">
          <input
            type="text"
            placeholder="Instagram"
            value={handles.instagram}
            onChange={(e) => setHandles(prev => ({
              ...prev,
              instagram: e.target.value
            }))}
          />
          <input
            type="text"
            placeholder="Facebook"
            value={handles.facebook}
            onChange={(e) => setHandles(prev => ({
              ...prev,
              facebook: e.target.value
            }))}
          />
          <input
            type="text"
            placeholder="LinkedIn"
            value={handles.linkedin}
            onChange={(e) => setHandles(prev => ({
              ...prev,
              linkedin: e.target.value
            }))}
          />
        </div>
      </div>

      <button className="next-button" onClick={handleSubmit}>
        Next
      </button>
    </div>
  );
};

export default ReferralMessage;
