import { Button, Modal } from '@/React-Bootstrap';

import CustomImage from 'elements/ImageWithPlaceholder';
import { StaticImageData } from '@/types';
import { memo } from 'react';

export type MessagePopUpProps = {
  ImgPath: StaticImageData | string;
  title: string;
  subText: string;
  isSuccess?: boolean;
  buttonText?: string;
  cancelButtonText?: string;
  onButtonClick?: () => void;
  onCancel?: () => void;
  onClose?: () => void;
  isRetry?: boolean;
  isCancel?: boolean;
};

const Message = ({
  ImgPath,
  title,
  subText,
  isSuccess = true,
  isRetry,
  onClose,
  onCancel,
  onButtonClick,
  buttonText,
  cancelButtonText = '',
}: MessagePopUpProps) => {
  return (
    <>
      <Modal.Header className="no-bg" closeButton onHide={onClose} />
      <Modal.Body>
        <div
          className={`${isSuccess ? 'success-container' : 'error-container'}`}
        >
          {ImgPath && (
            <CustomImage src={ImgPath} alt="Approved" width={86} height={86} />
          )}
          <div className="success-title">{title}</div>
          <p>{subText}</p>
        </div>
        <div className="btn-footer-container">
          {onCancel && !isSuccess && (
            <Button
              className="modal-btn"
              onClick={onCancel}
              variant="outline-primary"
            >
              {cancelButtonText}
            </Button>
          )}
          {buttonText && (
            <Button className="modal-btn" onClick={onButtonClick}>
              {buttonText}
            </Button>
          )}
        </div>
      </Modal.Body>
    </>
  );
};

export default memo(Message);
