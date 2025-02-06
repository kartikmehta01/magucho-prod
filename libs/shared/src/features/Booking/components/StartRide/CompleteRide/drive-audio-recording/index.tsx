import { useCallback, useState } from 'react';
import './../../index.scss';
// import { showToast } from '@/toast';
import { useFileUpload } from 'hooks/useFileUpload';
import { UploadCategory } from "@/types";
import { useDriveAudioRecordingMutation } from '@/service/driveExperienceApi';
interface Props {
  onNext: () => void;
  bookingNumber: string;
}

const DriveAudioRecording = ({ onNext, bookingNumber }: Props) => {
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [audioSrc, setAudioSrc] = useState<string>('');
  const { uploadAudioToS3Bucket } = useFileUpload();
  const [driveAudioRecording] = useDriveAudioRecordingMutation();
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
      console.log("file", file);
      if (file) {
      console.log(file);
      // Check if the file is an audio file and the correct format
      if (file.type.match(/audio\/(mp3|wav|m4a|aac|mpeg)/)) {
        setAudioFile(file);
        const url = URL.createObjectURL(file);
        setAudioSrc(url);
      } else {
        alert('Please select a valid audio file (MP3, WAV, M4A, AAC)');
      }
    }
  };

  const handleSubmit = async () => {
    if (isUploading) return; 
    if (audioFile) {
      try {
        setIsUploading(true);
        console.log(audioFile);
        const uploadedUrl = await uploadAudioToS3Bucket({
          file: audioFile,
          fileName: audioFile.name,
          uploadCategory: UploadCategory.CUSTOMER_FEEDBACK,
          contentType: audioFile.type,
        });

        if (uploadedUrl) {
         const response = await driveAudioRecording({
            bookingNumber,
            audioUrl: uploadedUrl,
          });

            console.log(response);
            console.log(uploadedUrl);
          onNext();
        }
        setIsUploading(false);
      } catch (error) {
        // console.error('Error uploading voice feedback:', error);
        // showToast('Failed to upload audio file. Please try again.');
      }
    } else {
      onNext(); // Skip if no file selected n
    }
  };

  const handleClear = () => {
    // if (audioSrc) {
    //   URL.revokeObjectURL(audioSrc);
    // }
    setAudioFile(null);
    setAudioSrc('');
    
    // Reset the file input element
    const fileInput = document.getElementById('audio-file-input') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  };
  
  return (
    <div className="content">
      <h2>Drive Audio Recording</h2>
      <p>Please upload your drive recording to document your experience. This helps us maintain quality and safety standards. You can record using any audio recording app and upload the file here.</p>

      <div className="voice-feedback-section">
        <div className="file-upload-controls">
          <input
            type="file"
            accept="audio/*"
            onChange={handleFileChange}
            style={{ display: 'none' }}
            id="audio-file-input"
          />
          
          {!audioFile ? (
            <label htmlFor="audio-file-input" className="upload-button" style={{marginTop: '10px', padding: '8px 16px', backgroundColor: 'black', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px'}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" fill="white"/>
                <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" fill="white"/>
              </svg>
              Select Audio File
            </label>
          ) : (
            <div className="audio-preview">
              <p>Audio File Selected</p>
              <p>{audioFile.name}</p>
              <button 
                className="clear-button"
                onClick={handleClear}
                style={{marginTop: '10px', padding: '8px 16px', backgroundColor: 'red', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', display: 'flex', alignItems: 'center',  }}
              >
                Clear Selection
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="next-button-container">
        <button 
          className="next-button" 
          onClick={handleSubmit}
        >
          Upload
        </button>
      </div>
    </div>
  );
};

export default DriveAudioRecording;