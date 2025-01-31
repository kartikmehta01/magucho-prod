"use client";
import React, { useState } from "react";
import "../index.scss";
import { useVehicleChecklistMutation } from "@/service/driveExperienceApi";
import { toast } from "react-toastify";

interface VehicleChecklistProps {
  onNext: () => void;
  onBack: () => void;
  bookingNumber: string;
}

const VEHICLE_PARAMETERS = [
  { key: "vehicleInterior", label: "Is the vehicle interior in good condition?" },
  { key: "entertainmentDisplay", label: "Is the entertainment display working?" },
  { key: "wipersWashers", label: "Are wipers and washers functioning?" },
  { key: "rearViewCamera", label: "Is rear view camera operational?" },
  { key: "brakesABS", label: "Are brakes and ABS working properly?" },
  { key: "autoPark", label: "Is auto park feature working?" },
  { key: "vehicleExterior", label: "Is vehicle exterior in good condition?" },
  { key: "glassMirrors", label: "Are glass and mirrors intact?" },
  { key: "windowGlass", label: "Are all windows clear and undamaged?" },
  { key: "exteriorLights", label: "Do all exterior lights work?" },
  { key: "trailerLamp", label: "Is trailer lamp connector working?" },
  { key: "windowControls", label: "Do window controls function properly?" },
  { key: "toolKit", label: "Is tool kit complete?" },
  { key: "spareTire", label: "Is spare tire in good condition?" },
  { key: "brakeFluid", label: "Is brake fluid level adequate?" },
  { key: "eDriveFluid", label: "Is eDrive fluid level correct?" },
  { key: "eDriveMounts", label: "Are eDrive mounts secure?" },
  { key: "electricalSystem", label: "Is electrical system functioning?" },
  { key: "safetyBelts", label: "Are safety belts working properly?" },
  { key: "navigationSystem", label: "Is navigation system working?" },
  { key: "airConditioning", label: "Is AC working properly?" },
  { key: "heatingSystem", label: "Is heating system working?" },
  { key: "horn", label: "Do horn and warning chimes work?" },
  { key: "childSafetyLocks", label: "Are child safety features working?" },
  { key: "sideViewMirrors", label: "Do side view mirrors work properly?" },
  { key: "rearviewMirror", label: "Is rearview mirror functional?" },
  { key: "blis", label: "Is blind spot system working?" },
  { key: "parkingBrake", label: "Is parking brake operational?" },
  { key: "ownersManual", label: "Is owner's manual present?" },
  { key: "keysRemote", label: "Do keys and remotes work?" },
  { key: "steeringControls", label: "Are steering controls responsive?" },
  { key: "doorHandles", label: "Do all door handles work?" },
  { key: "pushButton", label: "Is push-button start working?" },
  { key: "underbody", label: "Is underbody eDrive intact?" },
  { key: "tirePressure", label: "Is tire pressure monitoring working?" },
  { key: "wheels", label: "Are wheels and covers intact?" },
  { key: "amenities", label: "Are all amenities present?" },
];

const CLEANLINESS_CHECKS = [
  { key: "exteriorCleanliness", label: "Is vehicle exterior clean?" },
  { key: "interiorCleanliness", label: "Is vehicle interior clean?" },
  { key: "seatsCleanliness", label: "Are seats clean and stain-free?" },
];

interface VehicleChecklistQuestion {
  key: string;
  question: string;
  answer: string;
  type: string;
}

interface VehicleChecklistPayload {
  questions: VehicleChecklistQuestion[];
}


// YesButton Component
const YesButton = ({ selected, onClick, value }: { selected: boolean; onClick: () => void; value: string }) => (
  <button className={`yes ${selected ? "selected" : ""}`} onClick={onClick}>
    <svg
      width="15"
      height="16"
      viewBox="0 0 15 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <mask
        id="mask0_2696_19060"
        style={{ maskType: "alpha" }}
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="15"
        height="16"
      >
        <rect y="0.5" width="15" height="15" fill="black" />
      </mask>
      <g mask="url(#mask0_2696_19060)">
        <path
          d="M10.9062 13H4.64062V6.125L8.5625 2.25L8.82812 2.53125C8.89062 2.58333 8.94021 2.65625 8.97687 2.75C9.01312 2.84375 9.03125 2.92708 9.03125 3V3.09375L8.39062 6.125H12.7344C12.9948 6.125 13.2292 6.22917 13.4375 6.4375C13.6458 6.64583 13.75 6.88021 13.75 7.14062V7.90625C13.75 7.95833 13.7448 8.01813 13.7344 8.08562C13.724 8.15354 13.7083 8.21875 13.6875 8.28125L11.9688 12.3281C11.8854 12.5156 11.7421 12.6746 11.5387 12.805C11.3358 12.935 11.125 13 10.9062 13ZM5.26562 12.375H10.9062C11 12.375 11.0938 12.3515 11.1875 12.3044C11.2812 12.2577 11.349 12.1771 11.3906 12.0625L13.125 8V7.14062C13.125 7.02604 13.0885 6.93229 13.0156 6.85938C12.9427 6.78646 12.849 6.75 12.7344 6.75H7.625L8.34375 3.34375L5.26562 6.39062V12.375ZM4.64062 6.125V6.75H2.5V12.375H4.64062V13H1.875V6.125H4.64062Z"
          fill="#00B341"
        />
      </g>
    </svg>
    {value}
  </button>
);

// NoButton Component
const NoButton = ({ selected, onClick, value }: { selected: boolean; onClick: () => void; value: string }) => (
  <button className={`no ${selected ? "selected" : ""}`} onClick={onClick}>
    <svg
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <mask
        id="mask0_2696_19067"
        style={{ maskType: "alpha" }}
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="15"
        height="15"
      >
        <rect width="15" height="15" transform="matrix(-1 0 0 1 15 0)" fill="#FA6262" />
      </mask>
      <g mask="url(#mask0_2696_19067)">
        <path
          d="M10.9062 3H4.64062V9.875L8.5625 13.75L8.82812 13.4688C8.89062 13.4167 8.94 13.3462 8.97625 13.2575C9.01292 13.1692 9.03125 13.0885 9.03125 13.0156V12.9062L8.39062 9.875H12.7344C12.9948 9.875 13.2292 9.77333 13.4375 9.57C13.6458 9.36708 13.75 9.13542 13.75 8.875V8.09375C13.75 8.04167 13.7448 7.98167 13.7344 7.91375C13.724 7.84625 13.7083 7.78646 13.6875 7.73438L11.9688 3.6875C11.8854 3.48958 11.7421 3.32542 11.5387 3.195C11.3358 3.065 11.125 3 10.9062 3ZM5.26562 3.625H10.9062C11 3.625 11.0938 3.65104 11.1875 3.70312C11.2812 3.75521 11.349 3.83333 11.3906 3.9375L13.125 8V8.875C13.125 8.97917 13.0885 9.06771 13.0156 9.14062C12.9427 9.21354 12.849 9.25 12.7344 9.25H7.625L8.34375 12.6719L5.26562 9.60938V3.625ZM4.64062 9.875V9.25H2.5V3.625H4.64062V3H1.875V9.875H4.64062Z"
          fill="#FA6262"
        />
      </g>
    </svg>
    {value}
  </button>
);

const VehicleChecklist: React.FC<VehicleChecklistProps> = ({ onNext, onBack, bookingNumber }) => {
  const [checklist, setChecklist] = useState<{
    model: string;
    color: string;
    odometerReading: string;
    socReading: string;
    parameters: { [k: string]: boolean | null };
    cleanliness: { [k: string]: boolean | null };
    lastIssueResolved: boolean | null;
    remarks: string;
  }>({
    model: "",
    color: "",
    odometerReading: "",
    socReading: "",
    parameters: Object.fromEntries(VEHICLE_PARAMETERS.map((param) => [param.key, null])),
    cleanliness: Object.fromEntries(CLEANLINESS_CHECKS.map((check) => [check.key, null])),
    lastIssueResolved: null,
    remarks: "",
  });
  const [vehicleChecklist] = useVehicleChecklistMutation();


  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!bookingNumber) return;
    setIsSubmitting(true);

    try {
      const questions = [
        {
          key: 'model',
          question: 'Model',
          answer: checklist.model,
          type: 'Vehicle Details'
        },
        {
          key: 'color', 
          question: 'Color',
          answer: checklist.color,
          type: 'Vehicle Details'
        },
        {
          key: 'odometerReading',
          question: 'Odometer Reading',
          answer: checklist.odometerReading,
          type: 'Vehicle Details'
        },
        {
          key: 'socReading',
          question: 'SOC Reading',
          answer: checklist.socReading,
          type: 'Vehicle Details'
        },
        ...Object.entries(checklist.parameters).map(([key, value]) => {
          const parameter = VEHICLE_PARAMETERS.find(p => p.key === key);
          return {
            key,
            question: parameter?.label || key,
            answer: value?.toString() || '',
            type: 'Vehicle Parameters'
          };
        }),
        ...Object.entries(checklist.cleanliness).map(([key, value]) => {
          const check = CLEANLINESS_CHECKS.find(c => c.key === key);
          return {
            key,
            question: check?.label || key,
            answer: value?.toString() || '',
            type: 'Cleanliness'
          };
        }),
        {
          key: 'lastIssueResolved',
          question: 'Last Issue Resolved',
          answer: checklist.lastIssueResolved?.toString() || '',
          type: 'Resolution of Issues'
        },
        {
          key: 'remarks',
          question: 'Remarks',
          answer: checklist.remarks,
          type: 'Resolution of Issues'
        }
      ];
// console.log(questions);
      const response = await vehicleChecklist({
        bookingNumber,
        questions
      }).unwrap();

      toast.success("Vehicle checklist submitted successfully");
      onNext();
      setIsSubmitting(false);

    } catch (error) {
      toast.error("Failed to submit vehicle checklist");
      console.error(error);
      setIsSubmitting(false);
    }
  };
 

  return (
    <div className="content">
      <h2>Vehicle Checklist</h2>
      <h3>Please complete the vehicle inspection checklist</h3>

      <div className="checklist-form">
        {/* Basic Details */}
        <div className="form-group">
          <label>Model</label>
          <select
            value={checklist.model}
            onChange={(e) => setChecklist((prev) => ({ ...prev, model: e.target.value }))}
            style={{ width: '90%', padding: '10px', borderRadius: '10px', border: '1px solid #ccc', outline: 'none' }}
          >
            <option value="">Select Model</option>
            <option value="BE 6">BE 6</option>
            <option value="XEV 9e">XEV 9e</option>
            {/* <option value="both">Both</option> */}
          </select>
        </div>

        <div className="form-group">
          <label>Colour</label>
          <input
            type="text"
            value={checklist.color}
            onChange={(e) => setChecklist((prev) => ({ ...prev, color: e.target.value }))}
            placeholder="Enter Colour"
          />
        </div>

        <div className="form-group">
          <label>Odometer Reading</label>
          <input
            type="number"
            value={checklist.odometerReading}
            onChange={(e) => setChecklist((prev) => ({ ...prev, odometerReading: e.target.value }))}
            placeholder="Enter Odometer Reading"
          />
        </div>

        <div className="form-group">
          <label>SOC Reading</label>
          <input
            type="number"
            value={checklist.socReading}
            onChange={(e) => setChecklist((prev) => ({ ...prev, socReading: e.target.value }))}
            placeholder="Enter SOC Reading"
          />
        </div>

        {/* Parameters section */}
        <div className="parameters-section">
          <h3>Various Parameters</h3>
          {VEHICLE_PARAMETERS.map((param) => (
            <div key={param.key} className="form-group">
              <label>{param.label}</label>
              <div className="yes-no-buttons">
                <YesButton
                  selected={checklist.parameters[param.key] === true}
                  onClick={() =>
                    setChecklist((prev) => ({
                      ...prev,
                      parameters: {
                        ...prev.parameters,
                        [param.key]: true,
                      },
                    }))
                  }
                  value="Yes"
                />
                <NoButton
                  selected={checklist.parameters[param.key] === false}
                  onClick={() =>
                    setChecklist((prev) => ({
                      ...prev,
                      parameters: {
                        ...prev.parameters,
                        [param.key]: false,
                      },
                    }))
                  }
                  value="No"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Cleanliness Checks */}
        <div className="cleanliness-section">
          <h3>Cleanliness</h3>
          {CLEANLINESS_CHECKS.map((check) => (
            <div key={check.key} className="form-group">
              <label>{check.label}</label>
              <div className="yes-no-buttons">
                <YesButton
                  selected={checklist.cleanliness[check.key] === true} // Corrected
                  onClick={() =>
                    setChecklist((prev) => ({
                      ...prev,
                      cleanliness: {
                        ...prev.cleanliness,
                        [check.key]: true,
                      },
                    }))
                  }
                  value="Clean"
                />
                <NoButton
                  selected={checklist.cleanliness[check.key] === false} // Corrected
                  onClick={() =>
                    setChecklist((prev) => ({
                      ...prev,
                      cleanliness: {
                        ...prev.cleanliness,
                        [check.key]: false,
                      },
                    }))
                  }
                  value="Not Clean"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Issue Resolution */}
        <div className="form-group">
          <label>Resolution of the last reported issue on the vehicle</label>
          <div className="yes-no-buttons">
            <YesButton
              selected={checklist.lastIssueResolved === true}
              onClick={() => setChecklist((prev) => ({ ...prev, lastIssueResolved: true }))}
              value="Yes"
            />
            <NoButton
              selected={checklist.lastIssueResolved === false}
              onClick={() => setChecklist((prev) => ({ ...prev, lastIssueResolved: false }))}
              value="No"
            />
          </div>
          {checklist.lastIssueResolved === false && (
            
            <textarea
              value={checklist.remarks}
              onChange={(e) => setChecklist((prev) => ({ ...prev, remarks: e.target.value }))}
              placeholder="Please share remarks"
              rows={3}
              style={{marginTop:'10px'}}
            />
          )}
        </div>
      </div>

      <div className="next-button-container">
        <div className="accept-button-container">
          <button className="decline-button" onClick={onNext}>
            Skip
          </button>
          <button 
            className="next-button" 
            onClick={handleSubmit}
            disabled={isSubmitting}
            style={{ opacity: isSubmitting ? 0.7 : 1 }}
          >
            {isSubmitting ? 'Submitting...' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default VehicleChecklist;
