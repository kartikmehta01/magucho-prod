import React, { useState, useRef } from 'react';
import { Dialog } from '@mui/material';

interface ImageUploadHandlerProps {
  onImageSelected: (file: File) => void;
}

export const ImageUploadHandler: React.FC<ImageUploadHandlerProps> = ({ onImageSelected }) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCameraCapture = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      fileInputRef.current?.click();
      stream.getTracks().forEach(track => track.stop());
    } catch (error) {
      console.error('Failed to access camera:', error);
      alert('Failed to access camera. Please check your permissions.');
    }
  };

  const handleGalleryPick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageSelected(file);
      setIsDialogOpen(false);
    }
  };

  return (
    <div>
      <button onClick={() => setIsDialogOpen(true)}>
        Upload Image
      </button>

      <input
        type="file"
        ref={fileInputRef}
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />

      <Dialog
        open={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
      >
        <div className="p-4">
          <button
            onClick={handleCameraCapture}
            className="w-full mb-2 p-2 bg-blue-500 text-white rounded"
          >
            Take Photo
          </button>
          
          <button
            onClick={handleGalleryPick}
            className="w-full p-2 bg-blue-500 text-white rounded"
          >
            Choose from Gallery
          </button>
        </div>
      </Dialog>
    </div>
  );
};
