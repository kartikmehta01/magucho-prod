import { useEffect, useState } from 'react';

import { AssestTypes } from 'types/asset';
import { Button } from '@/React-Bootstrap';
import CertificateTable from './certificateTable';
import { ImageUpload } from 'types/image';
import { LogoItem } from '../../types';
import { ModalName } from '@/types';
import PreviewModal from './PreviewModal';
import { ROLES } from '@/features/authentication/types';
import { setPageLoader } from '@/segments/loading.Slice';
import { showToast } from '@/toast';
import { useAppDispatch } from 'hooks/storeHook';
import { useGetCertificateByLogosMutation } from '@/service/certificateApi';

const GenerateCertificate = ({
  role,
  assetType,
  assetId,
  companyName,
  assetName,
}: {
  role: ROLES;
  assetType?: AssestTypes;
  companyName: string;
  assetId?: string;
  assetName: string;
}) => {
  const dispatch = useAppDispatch();
  const [getCertificateLogos, response] = useGetCertificateByLogosMutation();
  const [refetch, setRefetch] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);
  const [showModal, setShowModal] = useState<string>('');
  const transFormData = (data: LogoItem[]) => {
    return data?.map((item: LogoItem) => {
      return { ...item?.logo, id: item?.id, isPrimary: false };
    });
  };
  const [listOfLogos, setListOfLogos] = useState<ImageUpload[]>();

  const handleCloseModal = () => {
    setShowModal('');
    setOpen(false);
  };

  useEffect(() => {
    if (refetch) {
      getCertificateLogos({
        type: assetType as AssestTypes,
        assetId: assetId as string,
      });
      setRefetch(false);
    }
  }, [refetch]);

  useEffect(() => {
    if (open) {
      getCertificateLogos({
        type: assetType as AssestTypes,
        assetId: assetId as string,
      });
    }
  }, [open]);
  useEffect(() => {
    if (response.isLoading) {
      dispatch(setPageLoader(true));
    }
    if (response.isError) {
      if ('data' in response.error) showToast(response?.data?.message, 'error');
      dispatch(setPageLoader(false));
    }
    if (response.isSuccess && response?.data?.data) {
      dispatch(setPageLoader(false));
      setListOfLogos(transFormData(response.data.data));
    }
  }, [response]);
  return (
    <div className="form-card">
      <div className="header-with-btn mb-4">
        <h2 className="admin-section-title">Certificates</h2>
        {role === ROLES.vendor && (
          <Button
            onClick={() => {
              setShowModal(ModalName.CERTIFICATE_MODAL);
              setOpen(true);
            }}
          >
            Preview
          </Button>
        )}
        {/* Modal to show the preview of the certificate how it will be look */}
        <PreviewModal
          setListOfLogos={setListOfLogos}
          setRefetch={setRefetch}
          handleCloseModal={handleCloseModal}
          open={open}
          showModal={showModal}
          assetName={assetName}
          companyName={companyName}
          setShowModal={setShowModal}
          assetId={assetId}
          assetType={assetType}
          listOfLogos={listOfLogos}
        />
      </div>
      {/* Table of users who have received the certificates corresponding to this training  */}
      <CertificateTable
        assetId={assetId as string}
        typeOfAsset={assetType as AssestTypes}
      />
    </div>
  );
};

export default GenerateCertificate;
