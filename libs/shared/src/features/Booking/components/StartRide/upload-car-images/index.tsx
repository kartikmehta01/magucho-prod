'use client';

import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { CLOSE, CAMERA } from "@/assets/images";
import { UploadCategory } from "@/types";
import { showToast } from "@/toast";
import { useImageContext } from "..";
import { getParsedFileName } from "@/features/vendor/constants/helper";
import {
  IMAGE_UPLOAD_SUPPORTED_EXTENSION,
  MAX_IMAGE_UPLOAD_SIZE,
} from "constants/static";
import { useFileUpload } from "hooks/useFileUpload";
import ImageWithPlaceholder from "@/elements/ImageWithPlaceholder";
// import "./index.scss";
// import "../index.scss";
import { useVehicleImagesMutation } from "@/service/driveExperienceApi";

interface CarImage {
  id: string;
  view: string;
  file: File | null;
  fileName: string;
}

interface UploadCarImagesProps {
  onNext: () => void;
}

export default function UploadCarImages({ onNext }: UploadCarImagesProps) {
  const params = useSearchParams();
  const bookingNumber = params.get("bookingNumber");
  const { setImageUrl } = useImageContext();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadVehicleImages] = useVehicleImagesMutation();

  const [carImages, setCarImages] = useState<CarImage[]>([
    { id: '1', view: 'Front View', file: null, fileName: '' },
    { id: '2', view: 'Back View', file: null, fileName: '' },
    { id: '3', view: 'Left Side', file: null, fileName: '' },
    { id: '4', view: 'Right Side', file: null, fileName: '' },
    { id: '5', view: 'Dashboard', file: null, fileName: '' },
    { id: '6', view: 'Odometer Reading', file: null, fileName: '' },
  ]);

  const { uploadBase64FileToS3Bucket } = useFileUpload();

  const uploadImage = useCallback(async (file: File) => {
    try {
      const reader = new FileReader();
      return new Promise((resolve, reject) => {
        reader.onload = async () => {
          try {
            const base64Data = reader.result as string;
            const base64Content = base64Data.split(',')[1];

            const uploadedData = await uploadBase64FileToS3Bucket({
              base64: base64Content,
              fileName: file.name,
              uploadCategory: UploadCategory.CUSTOMER_FEEDBACK,
              contentType: file.type,
            });

            resolve(uploadedData.original);
          } catch (error) {
            reject(error);
          }
        };
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(file);
      });
    } catch (err) {
      console.error("Error uploading image:", err);
      throw err;
    }
  }, [uploadBase64FileToS3Bucket]);

  const handleSubmit = async (skip: boolean) => {
    const imagesToUpload = carImages.filter(img => img.file);

    if (imagesToUpload.length === 0 && !skip) {
      showToast("Please capture at least one image", "error");
      return;
    }

    try {
      setIsLoading(true);
      
      // Upload all images in parallel
      const uploadPromises = imagesToUpload.map(async (img) => {
        if (!img.file) return null;
        const uploadedUrl = await uploadImage(img.file);
        return {
          key: img.view,
          type: img.file.type,
          url: uploadedUrl
        };
      });

      const uploadedImages = await Promise.all(uploadPromises);
      const validUploadedImages = uploadedImages.filter((img): img is { key: string; type: string; url: string } => img !== null);

      console.log("Images uploaded successfully:", {
        bookingNumber,
        images: validUploadedImages
      });

      const response = await uploadVehicleImages({
        bookingNumber: bookingNumber as string,
        images: validUploadedImages
      });

      onNext();
    } catch (error) {
      console.error("Error uploading images:", error);
      showToast("Failed to upload images. Please try again.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSkip = () => {
    // You can add any cleanup or state reset here if needed
    console.log("skipping");
    onNext(); // This will navigate to the next page
  };

  return (
    <div className="upload-car-images-container">
      <div className="content">
        <h1>Upload Car Images</h1>
        <p>Please capture clear images of the vehicle from all required angles</p>

        {/* Scrollable Container */}
        <div className="images-grid-container">
          <div className="images-grid">
            {carImages.map((item) => (
              <div key={item.id} className="image-upload-box">
                <label className="image-label">{item.view}</label>
                {!item.file && (
                  <div 
                    className="divToUploadImage"
                    onClick={() => {
                      const modalContainer = document.createElement('div');
                      modalContainer.style.position = 'fixed';
                      modalContainer.style.top = '0';
                      modalContainer.style.left = '0';
                      modalContainer.style.width = '100%';
                      modalContainer.style.height = '100%';
                      modalContainer.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
                      modalContainer.style.backdropFilter = 'blur(5px)';
                      modalContainer.style.zIndex = '999';
                      document.body.appendChild(modalContainer);

                      let currentFacingMode = 'environment';
                      
                      const startCamera = (facingMode = 'environment') => {
                        navigator.mediaDevices.getUserMedia({ 
                          video: { 
                            facingMode,
                            // width: { ideal: 1920 },
                            // height: { ideal: 1080 },
                            // zoom: 1,  // Disable zoom
                           
                          } 
                        })
                        .then(stream => {
                          const video = document.createElement('video');
                          video.srcObject = stream;
                          video.style.position = 'fixed';
                          video.style.top = '50%';
                          video.style.left = '50%';
                          video.style.transform = 'translate(-50%, -50%)';
                          video.style.width = '90%';
                          video.style.height = '80%';
                          video.style.objectFit = 'cover';
                          video.style.borderRadius = '12px';
                          video.style.zIndex = '1000';
                          modalContainer.appendChild(video);
                          
                          // Capture button
                          const captureBtn = document.createElement('button');
                          captureBtn.textContent = 'Capture';
                          captureBtn.style.position = 'fixed';
                          captureBtn.style.bottom = '40px';
                          captureBtn.style.left = '50%';
                          captureBtn.style.transform = 'translateX(-50%)';
                          captureBtn.style.zIndex = '1001';
                          captureBtn.style.padding = '12px 30px';
                          captureBtn.style.backgroundColor = '#007AFF';
                          captureBtn.style.color = 'white';
                          captureBtn.style.border = 'none';
                          captureBtn.style.borderRadius = '25px';
                          captureBtn.style.fontSize = '16px';
                          captureBtn.style.cursor = 'pointer';
                          modalContainer.appendChild(captureBtn);

                          // Close button
                          const closeBtn = document.createElement('button');
                          closeBtn.textContent = '×';
                          closeBtn.style.position = 'fixed';
                          closeBtn.style.top = '20px';
                          closeBtn.style.right = '20px';
                          closeBtn.style.zIndex = '1001';
                          closeBtn.style.backgroundColor = 'rgba(255, 255, 255, 0.3)';
                          closeBtn.style.color = 'white';
                          closeBtn.style.border = 'none';
                          closeBtn.style.borderRadius = '50%';
                          closeBtn.style.width = '40px';
                          closeBtn.style.height = '40px';
                          closeBtn.style.fontSize = '24px';
                          closeBtn.style.cursor = 'pointer';
                          closeBtn.style.display = 'flex';
                          closeBtn.style.alignItems = 'center';
                          closeBtn.style.justifyContent = 'center';
                          modalContainer.appendChild(closeBtn);

                          // Swap camera button
                          const swapBtn = document.createElement('button');
                          swapBtn.textContent = '⟲';
                          swapBtn.style.position = 'fixed';
                          swapBtn.style.top = '20px';
                          swapBtn.style.left = '20px';
                          swapBtn.style.zIndex = '1001';
                          swapBtn.style.backgroundColor = 'rgba(255, 255, 255, 0.3)';
                          swapBtn.style.color = 'white';
                          swapBtn.style.border = 'none';
                          swapBtn.style.borderRadius = '50%';
                          swapBtn.style.width = '40px';
                          swapBtn.style.height = '40px';
                          swapBtn.style.fontSize = '24px';
                          swapBtn.style.cursor = 'pointer';
                          swapBtn.style.display = 'flex';
                          swapBtn.style.alignItems = 'center';
                          swapBtn.style.justifyContent = 'center';
                          modalContainer.appendChild(swapBtn);

                          video.play();

                          // Handle swap camera
                          swapBtn.onclick = () => {
                            stream.getTracks().forEach(track => track.stop());
                            video.remove();
                            currentFacingMode = currentFacingMode === 'environment' ? 'user' : 'environment';
                            startCamera(currentFacingMode);
                          };

                          // Handle close
                          closeBtn.onclick = () => {
                            stream.getTracks().forEach(track => track.stop());
                            modalContainer.remove();
                          };

                          captureBtn.onclick = () => {
                            const canvas = document.createElement('canvas');
                            canvas.width = video.videoWidth;
                            canvas.height = video.videoHeight;
                            const context = canvas.getContext('2d');
                            context?.drawImage(video, 0, 0, canvas.width, canvas.height);
                            
                            canvas.toBlob((blob) => {
                              if (!blob) return;
                              
                              const file = new File([blob], `camera_image_${Date.now()}.jpg`, { type: 'image/jpeg' });
                              const fileSizeInMb = file.size / 10 ** 6;

                              if (fileSizeInMb > MAX_IMAGE_UPLOAD_SIZE) {
                                setError(
                                  `Maximum file size allowed is less than ${MAX_IMAGE_UPLOAD_SIZE}MB, Current file size is ${fileSizeInMb.toFixed(
                                    2
                                  )} Mb`
                                );
                                return;
                              }

                              setError("");
                              setCarImages(prev =>
                                prev.map(img =>
                                  img.id === item.id
                                    ? { ...img, file: file, fileName: getParsedFileName(file.name) }
                                    : img
                                )
                              );

                              // Cleanup
                              stream.getTracks().forEach(track => track.stop());
                              modalContainer.remove();
                            }, 'image/jpeg', 0.8);
                          };
                        })
                        .catch(err => {
                          console.error('Error accessing camera:', err);
                          setError('Failed to access camera. Please make sure camera permissions are granted.');
                          modalContainer.remove();
                        });
                      };

                      // Start with rear camera
                      startCamera('environment');
                    }}
                  >
                    {/* <ImageWithPlaceholder
                      src={CAMERA}
                      alt="Upload"
                      width={22}
                      height={12}
                      color="#000"
                    /> */}
                    <span>Take Picture</span>
                  </div>
                )}
                {item.file && (
                    <div className="file-preview-container">
                    <img src={URL.createObjectURL(item.file)} alt="license" className="license-image" />
                    <div
                      onClick={() => {
                        setCarImages(prev =>
                          prev.map(img =>
                            img.id === item.id
                              ? { ...img, file: null, fileName: '' }
                              : img
                          )
                        );
                      }}
                      className="delete-button"
                    >
                      <ImageWithPlaceholder
                        src={CAMERA}
                        alt="Delete"
                        width={22}
                        height={12}
                        color="#000"
                      />
                    </div>
                  </div>
                  )}

              </div>
            ))}
          </div>
        </div>

        {error && <p className="error-message">{error}</p>}

        <div className="next-button-container">
          <div className="accept-button-container">
            <button className="decline-button" onClick={() => handleSubmit(true)}>
              Skip
            </button>
            <button
              className="accept-button"
              onClick={() => handleSubmit(false)}
              disabled={isLoading}
            >
              {isLoading ? "Uploading..." : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}