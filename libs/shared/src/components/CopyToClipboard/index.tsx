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
      <div className="d-flex align-items-center" style={{
        border: '1px dashed #ced4da',
        borderRadius: '4px',
        padding: '8px 12px',
        margin: 0,
        flex: 1
      }}>
        <p className="url-text" style={{ margin: 0, flex: 1 }}>
          {textToCopy}
        </p>
        <p
          onClick={handleCopyClick}
          style={{
            cursor: 'pointer',
            opacity: copied ? 0 : 1,
            marginLeft: '8px'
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
