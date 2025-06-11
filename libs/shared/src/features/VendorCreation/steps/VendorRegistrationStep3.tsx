import { ADMIN_ENDPOINTS, APIS_ENDPOINTS } from 'constants/endpoints';
import { VendorCreateStepPageProps, buttonTypes } from '../types';
// import VendorKycTableListing from '../../../features/vendor/components/VendorKycTableListing';
import { memo, useState } from 'react';

import { Form } from '@/React-Bootstrap';
import KycModal from '../../../components/Modals/kycModal';
import { ProfileInfoStep3 } from '@/features/vendor/ProfileInfo/steps/ProfileInfoStep3';
import { RequestManagementStatus } from '@/features/admin/types';
import StepperFooter from '../../../components/StepperFooter/index';
import VendorKycTableListing from '../../../features/vendor/components/VendorKycTableListing';
import { VendorRegisterStepPageProps } from './VendorRegistrationStep1';
import { showToast } from '@/toast';
import { useRouter } from 'next/navigation';

const VendorRegistrationStep3 = memo(
  ({
    companyId,
    companyDetails,
    cancle,
    setRefetch,
    status,
    setShowConfirmationModal,
    pre,
  }: VendorRegisterStepPageProps) => {
    const [show, setShow] = useState(false);
    const [refetch, setTableRefetch] = useState<boolean>(false);
    const router = useRouter();

    const handleSubmit = (e: any) => {
      e.preventDefault();
      showToast('Submitted Successfully', 'success');
      if (status === RequestManagementStatus.INVITE_READY) {
        setShowConfirmationModal && setShowConfirmationModal(true);
      }
      router.push(ADMIN_ENDPOINTS.VENDOR_MANAGEMENT.REQUESTS);
    };

    const handleRefetch = (e: boolean) => {
      setTableRefetch(e);
    };

    // Show KYC form by default if verification flags are not set
    const showKycForm = !companyDetails?.isAddressVerified || !companyDetails?.isIdentityVerified;

    return (
      <Form className="form-card" onSubmit={handleSubmit}>
        {showKycForm ? (
          <>
            <div>
              <KycModal
                companyDetails={companyDetails}
                show={show}
                setShow={setShow}
                setRefetch={
                  setRefetch
                    ? () => {
                        setRefetch(true);
                        handleRefetch(true);
                      }
                    : () => {}
                }
              />
            </div>
            {companyId && (
              <VendorKycTableListing
                refetch={refetch}
                setTableRefetch={handleRefetch}
                id={companyId}
                url={APIS_ENDPOINTS.kyc.KYC_DATA}
                resetUrl={APIS_ENDPOINTS.kyc.RESET_COUNT}
              />
            )}
          </>
        ) : (
          <ProfileInfoStep3
            cancle={() => {}}
            companyId={companyDetails?.id}
            companyDetails={companyDetails}
          />
        )}
        <StepperFooter<VendorCreateStepPageProps>
          type={buttonTypes.submit}
          cancle={cancle}
          is_submit={true}
          pre={pre}
        />
      </Form>
    );
  },
);

export default VendorRegistrationStep3;
