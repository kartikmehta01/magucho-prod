import { useEffect, useState } from "react";
import { DriveExperience, useUploadMediaMutation } from "../../../../../../store/apiServices/driveExperienceApi";
import "./../../index.scss";
import UploadImagesWithoutRepeter from "@/components/UploadImages/WithoutRepeter";
import { ActionType, ImageUpload, UploadCategory } from "@/types";
import { showToast } from "@/toast";
import { CLOSE } from "@/assets/images";
import ImageWithPlaceholder from "@/elements/ImageWithPlaceholder";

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

  const handleImageChange = (item: ImageUpload) => {
    const newImages = [...images];
    newImages.push(item);
    setImages(newImages);
  };

  const handleDeleteImage = (item: ImageUpload) => {
    // delete image from images array
    setImages(images.filter((img) => img.publicUrl !== item.publicUrl));
  };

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

  return (
    <div className="customer-images-container">
      <h2>Customer images</h2>
      <p>Please capture images of the customer with the vehicle</p>
      <div className="upload-license-button-container">
        <UploadImagesWithoutRepeter
          title="Upload Customer Images"
          required={true}
          multiple={true}
          errors={{}}
          listOfImages={[]}
          addUpdateImageData={handleImageChange}
          deleteImageData={handleDeleteImage}
          UploadCategory={UploadCategory.CUSTOMER_FEEDBACK}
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
