import { useState } from 'react';
import { useUploadMediaMutation } from '../../../../../../store/apiServices/driveExperienceApi';
import './../../index.scss';
import UploadImagesWithoutRepeter from "@/components/UploadImages/WithoutRepeter";
import { ImageUpload, UploadCategory } from "@/types";
import { showToast } from "@/toast";

interface Props {
  onNext: () => void;
  bookingNumber: string;
}

const UploadCustomerImages = ({ onNext, bookingNumber }: Props) => {
  const [images, setImages] = useState<string[]>([]);
  const [uploadMedia] = useUploadMediaMutation();
  const [isLoading, setIsLoading] = useState(false);

  const handleImageChange = (item: ImageUpload) => {
    const newImages = [...images];
    newImages.push(item.publicUrl);
    setImages(newImages);
  };

  const handleDeleteImage = (item: ImageUpload) => {
    const index = images.findIndex(img => img === item.publicUrl);
    if (index !== -1) {
      const newImages = [...images];
      newImages.splice(index, 1);
      setImages(newImages);
    }
  };

  const handleNext = async () => {
    try {
      setIsLoading(true);
      await uploadMedia({
        bookingNumber,
        images,
        videos: []
      });
      onNext();
      setIsLoading(false);
    } catch (error) {
      console.error("Error uploading images:", error);
      showToast('Something went wrong', 'error');
      setIsLoading(false);
    }
  };

  return (
    <div className="upload-images-container">
      <h2>Customer images</h2>
      <p>Please capture images of the customer with the vehicle</p>

      <UploadImagesWithoutRepeter
        title="Upload Customer Images"
        required={true}
        multiple={true}
        errors={{}}
        listOfImages={images.map(img => ({ publicUrl: img, fileName: "customer", basePath: "" }))}
        addUpdateImageData={handleImageChange}
        deleteImageData={handleDeleteImage}
        UploadCategory={UploadCategory.CUSTOMER_FEEDBACK}
      />

      <div className="button-container">
        <button 
          className="skip-button" 
          onClick={onNext}
          disabled={isLoading}
        >
          Skip
        </button>
        <button 
          className="next-button" 
          onClick={handleNext}
          disabled={isLoading || images.length === 0}
        >
          {isLoading ? 'Uploading...' : 'Next'}
        </button>
      </div>
    </div>
  );
};

export default UploadCustomerImages;
