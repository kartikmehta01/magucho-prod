'use client';

import { Button } from '@/React-Bootstrap';
import Icon from '../Icon';
import LoadingSpinner from '../LoadingSpinner';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const Certificate = ({
  isDownloadable = false,
  html = '',
  landscape,
  portrait,
  error,
}: {
  isPublic?: boolean;
  isQueryParam?: boolean;
  error: boolean;
  isDownloadable?: boolean;
  html?: string;
  landscape?: boolean;
  portrait?: boolean;
}) => {
  const router = useRouter();
  const handleBack = () => {
    router.push('/');
  };
  const [loading, setLoading] = useState<boolean>(false);
  // Function to convert HTML to Canvas and then to PDF";
  const convertIntoCanvas = async () => {
    const div = document.getElementById('capture');
    const scale = 5;
    if (div) {
      setLoading(true);
      html2canvas(div, { scale }).then((canvas: any) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({
          orientation: landscape
            ? 'landscape'
            : portrait
              ? 'portrait'
              : 'landscape',
          unit: 'in',
          compress: true, // Enable compression
        });
        const width = pdf.internal.pageSize.getWidth();
        const height = pdf.internal.pageSize.getHeight();
        pdf.addImage(imgData, 'JPEG', 0, 0, width, height);
        pdf.save('certificate.pdf');
        setLoading(false);
      });
    }
  };

  return error ? (
    <div className="no-certificate-found-container">
      <h1 className="no-certificate-found-title">No Certificate Found</h1>
      <p className="no-certificate-found-message">
        Sorry, we couldn't find the certificate you are looking for.
      </p>
      <Button className="modal-btn" onClick={handleBack}>
        Go Back
      </Button>
    </div>
  ) : (
    <div style={{ margin: '0 20px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        <div
          style={{
            margin: 0,
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            textAlign: 'right',
            zIndex: 1,
          }}
        >
          {isDownloadable && (
            <button
              onClick={convertIntoCanvas}
              disabled={loading}
              style={{
                appearance: 'none',
                cursor: 'pointer',
                background: '#fff',
                border: '0',
                height: '40px',
                width: '40px',
                borderRadius: '100%',
              }}
            >
              {loading ? (
                <LoadingSpinner extraClass="download-spinner" />
              ) : (
                <Icon name="download" height={22} width={22} />
              )}
            </button>
          )}
        </div>
        <div
          id="capture"
          style={{ width: '100%' }}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </div>
  );
};

export default Certificate;
