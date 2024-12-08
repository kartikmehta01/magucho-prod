import Checkbox from "@/elements/CheckBox";
import {
  useUpdateMediaConsentMutation,
  useUpdateSocialMediaHandlesMutation,
} from "@/service/driveExperienceApi";
import { useEffect, useState } from "react";
import Switch from "react-switch";

export default function Consent({
  onNext,
  bookingNumber,
}: {
  onNext: () => void;
  bookingNumber: string;
}) {
  const [updateMediaConsent] = useUpdateMediaConsentMutation();
  const [updateSocialHandles] = useUpdateSocialMediaHandlesMutation();
  const [error, setError] = useState<boolean>(false);
  const [socialMediaHandles, setSocialMediaHandles] = useState({
    instagram: "",
    facebook: "",
    linkedin: "",
    twitter: "",
  });

  const consentList = [
    {
      id: "socialMedia",
      key: "Social Media and Communication Channels",
      consent:
        "I hereby provide my consent to Mahindra Electric Automobile Ltd. to use my image/video on Mahindra's official social media accounts and other communication platforms.",
    },
    {
      id: "promotionalMaterial",
      key: "Promotional Content",
      consent:
        "I hereby provide my consent to Mahindra Electric Automobile Ltd. to use my image/video in promotional materials, advertisements, and campaigns for Mahindra Electric.",
    },
  ];

  const [consentState, setConsentState] = useState<{
    socialMedia: boolean;
    promotionalMaterial: boolean;
  }>({
    socialMedia: false,
    promotionalMaterial: false,
  });

  const handleSubmit = async () => {
    if (!consentState.socialMedia && !consentState.promotionalMaterial) {
      setError(true);
      return;
    }
    await updateMediaConsent({
      bookingNumber,
      socialMedia: consentState.socialMedia,
      promotionalMaterial: consentState.promotionalMaterial,
    });

    const formattedHandles = Object.entries(socialMediaHandles)
      .filter(([_, value]) => value)
      .map(([network, handle]) => ({
        network: network.toUpperCase(),
        handle,
      }));

    if (formattedHandles.length > 0) {
      await updateSocialHandles({
        bookingNumber,
        handles: formattedHandles,
      });
    }
  };

  useEffect(() => {
    if (consentState.socialMedia && consentState.promotionalMaterial) {
      setError(false);
    }
  }, [consentState, socialMediaHandles]);

  return (
    <div className="content">
      <h2>Consent for media usage</h2>
      <p>
        I hereby provide my consent to Mahindra Electric Automobile Ltd. for the
        following purposes:
      </p>

      {consentList.map((consent) => (
        <div key={consent.key} className="consent-item">
          <div className="consent-content">
            <h3>{consent.key}</h3>
            <p>{consent.consent}</p>
          </div>
          <div className="consent-checkbox">
            <Switch
              onChange={(checked) =>
                setConsentState((prev) => ({
                  ...prev,
                  [consent.id as keyof typeof consentState]: checked,
                }))
              }
              checked={
                consentState[consent.id as keyof typeof consentState] || false
              }
              onColor="#000"
              offColor={error ? "#FF0000" : "#888"}
            />
          </div>
        </div>
      ))}

      <div className="social-handles">
        <h3>Social Media Handles</h3>
        {Object.entries(socialMediaHandles).map(([key, value]) => (
          <div className="form-group" key={key}>
            <label>{key.charAt(0).toUpperCase() + key.slice(1)}</label>
            <input
              type="text"
              id={`${key}-handle`}
              value={value}
              onChange={(e) =>
                setSocialMediaHandles((prev) => ({
                  ...prev,
                  [key]: e.target.value,
                }))
              }
            />
          </div>
        ))}
      </div>

      <div className="next-button-container">
        <button className="next-button" onClick={handleSubmit}>
          Next
        </button>
      </div>
    </div>
  );
}
