import 'cropperjs/dist/cropper.css';
import '@/assets/style/imageUploadModal.scss';

import Cropper, { ReactCropperElement } from 'react-cropper';
import {
  IMAGE_UPLOAD_SUPPORTED_EXTENSION,
  MAX_IMAGE_UPLOAD_SIZE,
} from 'constants/static';
import { createRef, memo, useCallback, useEffect, useState } from 'react';

import { Button } from '@/React-Bootstrap';
import { getParsedFileName } from '@/features/vendor/constants/helper';

interface CropperElementProps {
  setFileName: (val: string) => void;
  setContentType: (val: string) => void;
  aspectRatio: number;
  cropImage(croppedImage: string): void;
  isForcedJpeg?: boolean;
  isFirstImage: boolean;
}

const CropperElement = ({
  setFileName,
  aspectRatio,
  cropImage,
  setContentType,
  isForcedJpeg = false,
  isFirstImage,
}: CropperElementProps) => {
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);
  const [error, setError] = useState<string | null>(null);
  const [contentTypeForLocalUse, setContentTypeForLocalUse] =
    useState<string>('');
  const cropperRef = createRef<ReactCropperElement>();
  useEffect(() => {
    setImage(null);
  }, []);

  const onChange = (e: any) => {
    e.preventDefault();
    let files;
    if (e.dataTransfer) {
      files = e.dataTransfer.files;
    } else if (e.target) {
      files = e.target.files;
    }
    const fileSizeInMb = files[0].size / 10 ** 6;
    const fileType: string = files[0].name.split('.').pop();
    if (
      !IMAGE_UPLOAD_SUPPORTED_EXTENSION.includes(fileType.toLocaleUpperCase())
    ) {
      setError(
        `Unsupported File format. Only ${IMAGE_UPLOAD_SUPPORTED_EXTENSION.join(
          ', ',
        )} files are allowed to upload`,
      );
      return;
    } else if (fileSizeInMb <= MAX_IMAGE_UPLOAD_SIZE) {
      setError('');
      const reader = new FileReader();
      reader.onload = () => {
        if (!isFirstImage) {
          cropImage(reader.result as string); // IMMEDIATE UPLOAD
        } else {
          setImage(reader.result as any); // PROCEED TO CROP
        }
      };
      setFileName(getParsedFileName(files[0].name));
      setContentType(isForcedJpeg ? 'image/jpeg' : files[0]?.type);
      setContentTypeForLocalUse(isForcedJpeg ? 'image/jpeg' : files[0]?.type);
      reader.readAsDataURL(files[0]);
    } else {
      setError(
        `Maximum file size allowed is less then 5mb, Current file size is ${fileSizeInMb.toFixed(
          2,
        )} Mb`,
      );
    }
  };

  const onCrop = useCallback(() => {
    if (!image) {
      return;
    }
    setLoading(true);
    setTimeout(async () => {
      const croppedImage = cropperRef.current?.cropper
        ?.getCroppedCanvas()
        .toDataURL(contentTypeForLocalUse);
      if (typeof croppedImage !== 'undefined') {
        cropImage(croppedImage);
      }
      setLoading(false);
    });
  }, [image, cropImage, cropperRef.current, contentTypeForLocalUse]);

  return (
    <div className="image-upload-modal">
      <div className="w-full">
        {!image ? (
          <>
            <div className="divToUploadImage">
              <label>
                Click To Upload Image
                <span>Max file size allowed is {MAX_IMAGE_UPLOAD_SIZE} MB</span>
              </label>
              <input
                id="fileUpload"
                type="file"
                accept="image/*"
                onChange={onChange}
              />
            </div>
            {error && (
              <span className="text-danger error-message">{error}</span>
            )}
          </>
        ) : (
          <>
            <Cropper
              ref={cropperRef}
              aspectRatio={aspectRatio}
              src={image}
              viewMode={0}
              scalable={false}
              minCropBoxHeight={10}
              minCropBoxWidth={10}
              background={false}
              responsive={true}
              autoCropArea={1}
              checkOrientation={false}
              guides={true}
              center
              className={aspectRatio === 0 ? 'logo-container' : ''}
            />
            <p className="sub-heading">
              * Use pinch gestures to zoom in or out, or scroll to adjust the
              zoom level.
            </p>
          </>
        )}
      </div>
      <div className="btn-container">
        <Button
          disabled={!image || loading ? true : false}
          variant="primary"
          onClick={onCrop}
        >
          {loading ? 'Cropping...' : 'Crop'}
        </Button>
      </div>
    </div>
  );
};

export default memo(CropperElement);
