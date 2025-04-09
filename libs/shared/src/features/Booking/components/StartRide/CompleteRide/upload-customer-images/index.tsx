import { useCallback, useEffect, useState } from "react";
import { DriveExperience, useUploadMediaMutation } from "../../../../../../store/apiServices/driveExperienceApi";
import "./../../index.scss";
import UploadImagesWithoutRepeter from "@/components/UploadImages/WithoutRepeter";
import { ActionType, ImageUpload, UploadCategory } from "@/types";
import { showToast } from "@/toast";
import { CLOSE, ARROWBACK } from "@/assets/images";
import ImageWithPlaceholder from "@/elements/ImageWithPlaceholder";
import { IMAGE_UPLOAD_SUPPORTED_EXTENSION, MAX_IMAGE_UPLOAD_SIZE } from "@/constants";
import { getParsedFileName } from "@/features/vendor/constants/helper";
import { useFileUpload } from "hooks/useFileUpload";

interface Props {
  onNext: () => void;
  onSkip: () => void;
  bookingNumber: string;
  bookingDriveExperience: DriveExperience | null;
}

const UploadCustomerImages = ({ onNext, onSkip, bookingNumber, bookingDriveExperience }: Props) => {
  const [images, setImages] = useState<ImageUpload[]>(
    bookingDriveExperience?.customerMedia?.images.map((img) => ({
      publicUrl: img,
      preview: img,
      fileName: "",
      basePath: "",
    })) || []
  );
  const [uploadMedia] = useUploadMediaMutation();
  const [isLoading, setIsLoading] = useState(false);
  const [tempImage, setTempImage] = useState<string | null>(null);
  const [tempFileName, setTempFileName] = useState<string | null>(null);
  const [tempContentType, setTempContentType] = useState<string | null>(null);

  const handleImageChange = (item: ImageUpload) => {
    const newImages = [...images];
    newImages.push(item);
    setImages(newImages);
  };

  const handleDeleteImage = (item: ImageUpload) => {
    // delete image from images array
    setImages(images.filter((img) => img.publicUrl !== item.publicUrl));
  };

  const onChange = (e: any) => {
    e.preventDefault();
    let files;
    if (e.dataTransfer) {
      files = e.dataTransfer.files;
    } else if (e.target) {
      files = e.target.files;
    }
    const fileSizeInMb = files[0].size / 10 ** 6;
    const fileType: string = files[0].name.split(".").pop();
    if (
      !IMAGE_UPLOAD_SUPPORTED_EXTENSION.includes(fileType.toLocaleUpperCase())
    ) {
      return;
    } else if (fileSizeInMb <= MAX_IMAGE_UPLOAD_SIZE) {
      const reader = new FileReader();
      let prevImage = "";
      reader.onload = () => {
        prevImage = reader.result as any;
        setTempImage(prevImage);
      };
      let fileName = getParsedFileName(files[0].name);
      let contentType = files[0]?.type;
      let contentTypeForLocalUse = files[0]?.type;
      reader.readAsDataURL(files[0]);
      setTempFileName(fileName);
      setTempContentType(contentType);
    } else {
    }
  };

  useEffect(() => {
    if (tempImage) {
      uploadImage();
    }
  }, [tempImage]);

  const handleNext = async () => {
    try {
      setIsLoading(true);
      await uploadMedia({
        bookingNumber,
        images: images.map((img) => img.publicUrl),
        videos: [],
      });
      onNext();
      setIsLoading(false);
    } catch (error) {
      console.error("Error uploading images:", error);
      showToast("Something went wrong", "error");
      setIsLoading(false);
    }
  };
  const { uploadBase64FileToS3Bucket } = useFileUpload();

  const uploadImage = useCallback(async () => {
    if (!tempImage || !tempFileName || !tempContentType) return;
    try {
      const uploadedData = await uploadBase64FileToS3Bucket({
        base64: tempImage,
        fileName: tempFileName as string,
        uploadCategory: UploadCategory.CUSTOMER_FEEDBACK,
        contentType: tempContentType as string,
        });
        const { preview, original: uploadedImage } = uploadedData;
        const url = new URL(uploadedImage as string);
        const imageDataToSet: ImageUpload = {
            publicUrl: String(uploadedImage),
            basePath:
                url.pathname[0] === "/"
                    ? url?.pathname?.slice(1)?.replace(tempFileName as string, "")
                    : url?.pathname,
              fileName: tempFileName as string,
            groupTag: "default",
            actionType: ActionType.CREATE,
            alt: "magucho",
            isPrimary: false,
            preview: preview,
        };
        handleImageChange(imageDataToSet);
        setTempImage(null);
        setTempFileName(null);
        setTempContentType(null);
    } catch (err) {
        console.error("Error uploading image:", err);
    }
  }, [tempContentType, tempFileName, tempImage, uploadBase64FileToS3Bucket]);


  useEffect(() => {
    console.log(images);
  }, [images]);

  return (
    <div className="customer-images-container">
      {/* <div className="icons">
        <div className="back-icon">
          <ImageWithPlaceholder
            src={ARROWBACK}
            alt="back"
            width={24}
            height={24}
            className="back-icon"
            color="#000"
            onClick={() => window.history.back()}
          />
        </div>
        <div className="close-icon">
          <ImageWithPlaceholder
            src={CLOSE}
            alt="close"
            width={24}
            height={24}
            className="close-icon"
            color="#000"
            onClick={() => window.location.href = '/mobile-bookings'}
          />
        </div>
      </div> */}

      <h2>Customer images</h2>
      <p>Please capture images of the customer with the vehicle</p>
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
      <div className="all-images-container">
        {images.map((img, index) => (
          <div className="image-preview-container" key={`${img.publicUrl}-${index}`}>
            <div onClick={() => handleDeleteImage(img)} className="delete-button">
              <ImageWithPlaceholder
                src={CLOSE}
                alt="close"
                width={22}
                height={22}
                color="#000"
              />
            </div>
            <img
              src={img.preview || img.publicUrl}
              alt="customer"
              className="license-image"
            />
          </div>
        ))}
      </div>

      <div className="next-button-container">
        <div className="accept-button-container">
          <button
            className="decline-button"
            onClick={onSkip}
            disabled={isLoading}
          >
            Skip
          </button>
          <button
            className="accept-button"
            onClick={handleNext}
            disabled={isLoading || images.length === 0}
          >
            {isLoading ? "Uploading..." : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UploadCustomerImages;
