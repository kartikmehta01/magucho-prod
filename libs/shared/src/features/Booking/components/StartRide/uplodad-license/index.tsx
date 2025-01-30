import { useSearchParams } from "next/navigation";
import { useUploadDrivingLicenseMutation } from "../../../../../store/apiServices/driveExperienceApi";
import ImageWithPlaceholder from "@/elements/ImageWithPlaceholder";
import { CAMERA, CLOSE, DELETE } from "@/assets/images";
import { ActionType, ImageUpload, ModalName, UploadCategory } from "@/types";
import UploadImagesWithoutRepeter from "@/components/UploadImages/WithoutRepeter";
import { useState, useEffect, useCallback } from "react";
import { showToast } from "@/toast";
import { useImageContext } from "..";
import { getParsedFileName } from "@/features/vendor/constants/helper";
import {
  IMAGE_UPLOAD_SUPPORTED_EXTENSION,
  MAX_IMAGE_UPLOAD_SIZE,
} from "constants/static";
import { useFileUpload } from "hooks/useFileUpload";

export default function UploadLicense({ onNext }: { onNext: () => void }) {
  const params = useSearchParams();
  const bookingNumber = params.get("bookingNumber");
  const [uploadLicense] = useUploadDrivingLicenseMutation();
  const { imageUrl, setImageUrl } = useImageContext();
  const [image, setImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [publicUrl, setPublicUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [contentType, setContentType] = useState<string | null>(null);
  const [contentTypeForLocalUse, setContentTypeForLocalUse] = useState<
    string | null
  >(null);
  const [imagePath, setImagePath] = useState<ImageUpload | null>(null);

  const handleImageChange = (item: ImageUpload) => {
    setImageUrl(item.publicUrl);
    setPublicUrl(item.publicUrl);
  };

  const handleDeleteImage = () => {
    setImage(null);
    setPublicUrl(null);
  };

  const handleUploadLicense = async () => {
    try {
      setIsLoading(true);
      if (bookingNumber && imageUrl) {
        const response = await uploadLicense({
          bookingNumber,
          licenseUrl: imageUrl ?? "",
        });
        if ("data" in response) {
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
  const skipLicense =async () => {
    try {
      setIsLoading(true);
      if (bookingNumber ) {
        const response = await uploadLicense({
          bookingNumber,
          licenseUrl:   "Empty",
        });
        console.log('response', response);
        if ("data" in response) {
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
  }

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
      setError(
        `Unsupported File format. Only ${IMAGE_UPLOAD_SUPPORTED_EXTENSION.join(
          ", "
        )} files are allowed to upload`
      );
      return;
    } else if (fileSizeInMb <= MAX_IMAGE_UPLOAD_SIZE) {
      setError("");
      const reader = new FileReader();
      let prevImage = "";
      reader.onload = () => {
        prevImage = reader.result as any;
        setImage(prevImage);
      };
      setFileName(getParsedFileName(files[0].name));
      setContentType(files[0]?.type);
      setContentTypeForLocalUse(files[0]?.type);
      reader.readAsDataURL(files[0]);
    } else {
      setError(
        `Maximum file size allowed is less then 5mb, Current file size is ${fileSizeInMb.toFixed(
          2
        )} Mb`
      );
    }
  };

  const { uploadBase64FileToS3Bucket } = useFileUpload();

  useEffect(() => {
    uploadImage();
  }, [image]);

  const uploadImage = useCallback(async () => {
    if (!image) return;
    try {
        const uploadedData = await uploadBase64FileToS3Bucket({
            base64: image,
            fileName: fileName as string,
            uploadCategory: UploadCategory.CUSTOMER_FEEDBACK,
            contentType: contentType as string,
        });
        const { preview, original: uploadedImage } = uploadedData;
        const url = new URL(uploadedImage as string);
        const imageDataToSet: ImageUpload = {
            publicUrl: String(uploadedImage),
            basePath:
                url.pathname[0] === "/"
                    ? url?.pathname?.slice(1)?.replace(fileName as string, "")
                    : url?.pathname,
            fileName: fileName as string,
            groupTag: "default",
            actionType: ActionType.CREATE,
            alt: "magucho",
            isPrimary: false,
            preview: preview,
        };
        handleImageChange(imageDataToSet);
        setImagePath(imageDataToSet);
    } catch (err) {
        console.error("Error uploading image:", err);
    }
}, [contentType, uploadBase64FileToS3Bucket]);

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
        {/* <p>Click here to capture photo</p> */}

        {(image || imageUrl) && (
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
            <img src={image || imageUrl as string} alt="license" className="license-image" />
          </div>
        )}

        <div className="next-button-container">
          <div className="accept-button-container">
            <button className="decline-button" onClick={skipLicense}>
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
