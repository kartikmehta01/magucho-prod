'use client';

import '@/assets/style/qrcode.scss';

import { Button } from 'react-bootstrap';
import { DOWNLOAD } from '@/assets/images';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { QRCode } from 'react-qrcode-logo';
import html2canvas from 'html2canvas';
import { useCallback } from 'react';

interface IGenerateQrCodeProps {
  value: string;
  isDownloadable?: boolean;
  name: string;
  scale?: number;
}

export default function GenerateQRcode({
  value,
  isDownloadable,
  name,
  scale = 1,
}: IGenerateQrCodeProps) {
  const handleDownload = useCallback(() => {
    html2canvas(document.querySelector('#react-qrcode-logo') as any, {
      scale,
    }).then(function (canvas) {
      const link = document.createElement('a');
      link.download = `${name}.png`;
      link.href = canvas.toDataURL();
      link.click();
    });
  }, [name, scale]);

  return (
    <div className="pos-relative d-inline-block">
      <QRCode
        ecLevel="H"
        value={value}
        size={300}
        logoHeight={100}
        logoWidth={100}
        logoOpacity={1}
      />
      {isDownloadable && (
        <Button
          variant="link"
          className="qr-download-btn"
          onClick={handleDownload}
        >
          <ImageWithPlaceholder
            src={DOWNLOAD}
            alt="download"
            height={16}
            width={16}
          />
        </Button>
      )}
    </div>
  );
}
