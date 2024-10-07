import React, { useState } from 'react';

import CustomImage from '../../elements/ImageWithPlaceholder';
import { clipImage } from '@/assets/images';

interface CopyToClipboardButtonProps {
  textToCopy: string;
  label: string;
}

const CopyToClipboardButton: React.FC<CopyToClipboardButtonProps> = ({
  textToCopy,
  label,
}) => {
  const [copied, setCopied] = useState(false);
  const handleCopyClick = async () => {
    try {
      await navigator.clipboard.writeText(textToCopy);
    } catch (error) {
      console.error('Error copying to clipboard:', error);
    }
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 150);
  };

  return (
    <div className="copy-link">
      <p className="label-text">Copy link to share this product</p>
      <div className="d-flex align-items-center">
        <p className="url-text">
          <span>{label}:</span> {textToCopy}
        </p>
        <p
          onClick={handleCopyClick}
          style={{
            cursor: 'pointer',
            opacity: copied ? 0 : 1,
          }}
        >
          <CustomImage
            src={clipImage}
            alt={'Clip-board image'}
            width={20}
            height={20}
            className="clipboard-bg"
          />
        </p>
      </div>
    </div>
  );
};

export default CopyToClipboardButton;
