import { useSearchParams } from "next/navigation";
import { useUploadDrivingLicenseMutation } from "../../../../../store/apiServices/driveExperienceApi";
import ImageWithPlaceholder from "@/elements/ImageWithPlaceholder";
import { CAMERA, CLOSE, DELETE } from "@/assets/images";
import { ImageUpload, UploadCategory } from "@/types";
import UploadImagesWithoutRepeter from "@/components/UploadImages/WithoutRepeter";
import { useState, useEffect } from "react";
import { showToast } from "@/toast";
import { useImageContext } from "..";

export default function UploadLicense({ onNext }: { onNext: () => void }) {
  const params = useSearchParams();
  const bookingNumber = params.get("bookingNumber");
  const [uploadLicense] = useUploadDrivingLicenseMutation();
  const { imageUrl, setImageUrl } = useImageContext();
  const [image, setImage] = useState<string | null>(imageUrl ?? null);
  const [isLoading, setIsLoading] = useState(false);
  const [publicUrl, setPublicUrl] = useState<string | null>(imageUrl ?? null);

  const handleImageChange = (item: ImageUpload) => {
    setImage(item.preview ?? item.publicUrl);
    setPublicUrl(item.publicUrl);
  };

  const handleDeleteImage = () => {
    setImage(null);
    setPublicUrl(null);
  };

  const handleUploadLicense = async () => {
    try {
      setIsLoading(true);
      if (bookingNumber && image) {
        const response = await uploadLicense({
          bookingNumber,
          licenseUrl: publicUrl ?? "",
        });
        if ("data" in response) {
          setImageUrl(publicUrl ?? "");
          onNext();
        } else {
          showToast("Something went wrong", "error");
        }
      }
      setIsLoading(false);
    } catch (error) {
      console.error("Error uploading license:", error);
      showToast("Something went wrong", "error");
    }
  };
  //     return new Promise((resolve, reject) => {
  //         // Ensure MediaDevices API is available
  //         if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
  //             return reject(new Error("Camera access is not supported in this browser."));
  //         }

  //         // Request video stream
  //         navigator.mediaDevices.getUserMedia({ video: true })
  //             .then((stream: MediaStream) => {
  //                 const video = document.createElement("video");
  //                 video.srcObject = stream;
  //                 video.play();

  //                 const captureButton = document.createElement("button");
  //                 captureButton.innerText = "Capture";

  //                 // Add video and button to DOM
  //                 document.body.appendChild(video);
  //                 document.body.appendChild(captureButton);

  //                 captureButton.addEventListener("click", () => {
  //                     const canvas = document.createElement("canvas");
  //                     canvas.width = video.videoWidth;
  //                     canvas.height = video.videoHeight;

  //                     const context = canvas.getContext("2d");
  //                     if (!context) {
  //                         reject(new Error("Canvas context is not available."));
  //                         return;
  //                     }

  //                     context.drawImage(video, 0, 0, canvas.width, canvas.height);

  //                     // Stop video stream and clean up DOM
  //                     stream.getTracks().forEach(track => track.stop());
  //                     video.remove();
  //                     captureButton.remove();

  //                     // Return the captured image as a Blob
  //                     canvas.toBlob((blob) => {
  //                         if (blob) {
  //                             resolve(blob);
  //                         } else {
  //                             reject(new Error("Failed to capture image."));
  //                         }
  //                     }, "image/png");
  //                 });
  //             })
  //             .catch((error: Error) => {
  //                 reject(new Error(`Camera access failed: ${error.message}`));
  //             });
  //     });
  // };

  return (
    <div className="upload-license-container">
      <div className="content">
        <h1>Upload Driving License</h1>
        <p>
          For verification purposes, please upload a clear image of the guest
          {`’`}s driving license.
        </p>

        <div className="upload-license-button-container">
          <UploadImagesWithoutRepeter
            title="Upload Driving License"
            required={true}
            multiple={false}
            errors={{}}
            listOfImages={[]}
            addUpdateImageData={handleImageChange}
            deleteImageData={handleDeleteImage}
            UploadCategory={UploadCategory.CUSTOMER_FEEDBACK}
          />
          {/* <p>Click here to capture photo</p> */}
        </div>
        {image && (
          <div className="image-preview-container">
            <div onClick={handleDeleteImage} className="delete-button">
              <ImageWithPlaceholder
                src={CLOSE}
                alt="close"
                width={22}
                height={22}
                color="#000"
              />
            </div>
            <img src={image} alt="license" className="license-image" />
          </div>
        )}

        <div className="next-button-container">
          <div className="accept-button-container">
            <button className="decline-button" onClick={onNext}>
              Skip
            </button>
            <button className="accept-button" onClick={handleUploadLicense}>
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
