import ImageWithPlaceholder from "@/elements/ImageWithPlaceholder";


import { CAMERA } from "@/assets/images";

export default function UploadLicense() {

    const handleUploadLicense = async () => {
        try {
            const image = await openCamera(); // Function to open camera and capture image
            console.log("Image captured:", image);
            // Further processing of the captured image can be done here
        } catch (error) {
            console.error("Error capturing image:", error);
        }
    }

    const openCamera = (): Promise<Blob> => {
        return new Promise((resolve, reject) => {
            // Ensure MediaDevices API is available
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                return reject(new Error("Camera access is not supported in this browser."));
            }
    
            // Request video stream
            navigator.mediaDevices.getUserMedia({ video: true })
                .then((stream: MediaStream) => {
                    const video = document.createElement("video");
                    video.srcObject = stream;
                    video.play();
    
                    const captureButton = document.createElement("button");
                    captureButton.innerText = "Capture";
    
                    // Add video and button to DOM
                    document.body.appendChild(video);
                    document.body.appendChild(captureButton);
    
                    captureButton.addEventListener("click", () => {
                        const canvas = document.createElement("canvas");
                        canvas.width = video.videoWidth;
                        canvas.height = video.videoHeight;
    
                        const context = canvas.getContext("2d");
                        if (!context) {
                            reject(new Error("Canvas context is not available."));
                            return;
                        }
    
                        context.drawImage(video, 0, 0, canvas.width, canvas.height);
    
                        // Stop video stream and clean up DOM
                        stream.getTracks().forEach(track => track.stop());
                        video.remove();
                        captureButton.remove();
    
                        // Return the captured image as a Blob
                        canvas.toBlob((blob) => {
                            if (blob) {
                                resolve(blob);
                            } else {
                                reject(new Error("Failed to capture image."));
                            }
                        }, "image/png");
                    });
                })
                .catch((error: Error) => {
                    reject(new Error(`Camera access failed: ${error.message}`));
                });
        });
    };

  return (
    <div className="upload-license-container">
      <div className="content">
        <h1>Upload Driving License</h1>
        <p>
          For verification purposes, please upload a clear image of the guest{`’`}s
          driving license.
        </p>

        <div className="upload-license-button-container" onClick={() => handleUploadLicense()}>
          <ImageWithPlaceholder
            src={CAMERA}
            alt="upload"
            width={40}
            height={40}
          />
          <p>Click here to capture photo</p>
        </div>
      </div>
    </div>
  );
}
