import { Button } from '@/React-Bootstrap';
import { useEffect, useState } from 'react';
import { useCreateDigiLockerUrlMutation, useVerifyEAadhaarMutation } from '@/service/digiLockerApi';
import { showToast } from '@/toast';

interface KYCButtonProps {
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export default function KYCButton({ disabled = false, className = '', style }: KYCButtonProps) {
  const [createDigiLockerUrl, digiLockerResponse] = useCreateDigiLockerUrlMutation();
  const [verifyEAadhaar, verifyResponse] = useVerifyEAadhaarMutation();
  const [digiLockerWindow, setDigiLockerWindow] = useState<Window | null>(null);
  const [lastRequestId, setLastRequestId] = useState<string>('');

  useEffect(() => {
    // Check if the DigiLocker window was closed
    const checkWindow = setInterval(() => {
      if (digiLockerWindow && digiLockerWindow.closed) {
        console.log('DigiLocker tab was closed');
        console.log('Calling verify API');
        
        if (lastRequestId) {
          verifyEAadhaar({
            requestId: lastRequestId,
            consent: true,
            timestamp: new Date().toISOString()
          }).unwrap()
            .then((response) => {
              console.log('Verification response:', response);
              showToast('KYC verification successful', 'success');
            })
            .catch((error) => {
              console.error('Verification error:', error);
              showToast('Failed to verify KYC details', 'error');
            });
        }
        
        setDigiLockerWindow(null);
        clearInterval(checkWindow);
      }
    }, 1000);

    return () => {
      clearInterval(checkWindow);
    };
  }, [digiLockerWindow, lastRequestId, verifyEAadhaar]);

  const handleDigiLockerKYC = async () => {
    try {
      const response = await createDigiLockerUrl().unwrap();
      if (response.data?.data?.url) {
        setLastRequestId(response.data.data.requestId);
        const newWindow = window.open(response.data.data.url, '_blank');
        setDigiLockerWindow(newWindow);
      }
    } catch (error) {
      showToast('Failed to initiate KYC process', 'error');
    }
  };

  return (
    <Button
      variant="primary"
      className={className}
      style={{
        width: '100%',
        height: '40px',
        borderRadius: '8px',
        backgroundColor: '#0d6efd',
        border: 'none',
        color: 'white',
        fontWeight: '500',
        marginTop: '10px',
        display: 'block',
        ...style
      }}
      disabled={disabled || digiLockerResponse.isLoading}
      onClick={handleDigiLockerKYC}
    >
      {digiLockerResponse.isLoading ? 'Processing...' : 'Do KYC'}
    </Button>
  );
} 