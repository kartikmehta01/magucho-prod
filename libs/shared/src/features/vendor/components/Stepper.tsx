import { usePathname, useRouter, useSearchParams } from 'next/navigation';

type StepDescriptions = {
  [key: string]: { name: string; description: string };
};
type StepperProps = {
  steps: string[];
  descriptionOfEachStep: StepDescriptions;
  labels: string[];
  isSubmitted?: boolean;
};

export default function Stepper({
  steps,
  descriptionOfEachStep,
  labels,
  isSubmitted = false,
}: StepperProps) {
  const searchParams = useSearchParams();
  const pagePath = usePathname();
  const router = useRouter();
  const currentStep = searchParams?.get('step');
  const vendorId = searchParams?.get('vendorId');
  const assetId = searchParams?.get('assetId');
  const indexOfCurrentStep = steps.indexOf(currentStep || 'STEP1');
  if (currentStep && !steps?.includes(currentStep)) {
    const queryParams = vendorId
      ? `vendorId=${vendorId}`
      : assetId
        ? `assetId=${assetId}`
        : '';
    router.push(`${pagePath}?step=STEP1${queryParams && `&${queryParams}`}`);
  }

  return (
    <div className="stepper-container overflow-hidden">
      <div className="stepper-heading">
        <h4 className="title">
          {isSubmitted
            ? 'Profile Submitted'
            : descriptionOfEachStep[currentStep || 'STEP1']?.name}
        </h4>
        <p>
          {isSubmitted
            ? 'Your profile is Submitted and is under review. Once approved, you can onboard your services'
            : descriptionOfEachStep[currentStep || 'STEP1']?.description}
        </p>
      </div>
      {!isSubmitted && (
        <ul className="form-stepper form-stepper-horizontal">
          {/* Step 1 */}
          {steps.map((step, index) => (
            <li
              className={`form-stepper-list ${
                step === currentStep
                  ? 'form-stepper-active'
                  : index < indexOfCurrentStep
                    ? 'form-stepper-success'
                    : 'form-stepper-unfinished'
              }`}
              key={step}
            >
              <div style={{ cursor: 'pointer' }} className="link-item">
                <span className="form-stepper-circle">
                  <span></span>
                </span>
                <div className="label">{labels[index] || step}</div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
