'use client';

import '@/assets/style/qrcode.scss';
import { APPLICATION_ENDPOINTS } from '@/constants';
import { Button } from '@/React-Bootstrap';
import { useRouter } from 'next/navigation';

import { QrReader } from 'react-qr-reader';

export default function QrCodeReader({ stopScan }: { stopScan(): void }) {
  const router = useRouter();
  const handleScan = async (scanData: any) => {
    if (scanData && scanData !== '') {
      if (scanData) {
        router.push(
          `${APPLICATION_ENDPOINTS.VENDOR_MOBILE_BOOKINGS}/${scanData}`,
        );
      }
      stopScan();
    }
  };
  const handleError = (err: any) => {
    console.error(err);
  };

  return (
    <div className="qr-code-outer">
      <Button variant="link" className="close-btn" onClick={stopScan}></Button>
      <QrReader
        className="scan-container"
        constraints={{ facingMode: 'environment' }}
        onResult={(result, error) => {
          if (result) {
            handleScan(result);
          }

          if (error) {
            handleError(error);
          }
        }}
      />
    </div>
  );
}
