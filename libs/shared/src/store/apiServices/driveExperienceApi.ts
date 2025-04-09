import { BookedAssetResp } from '@/features/Booking/types';
import { baseQuery } from '.';
import { createApi } from '@reduxjs/toolkit/query/react';
import { createGetRequest, createPostRequest, createPutRequest } from 'lib/helper/api.helper';

// Types
export interface DriveExperience {
  bookingId: string;
  bookingNumber: string;
  otp: string;
  isOtpVerified: boolean;
  drivingLicenseUrl: string;
  termsAccepted: boolean;
  checkinTime:string;
  customerMedia: {
    images: string[];
    videos: string[];
  };
  
  vehicleChecklist: {
    questions: {
      key: string;
      type: string;
      question: string;
      answer: string;
    }[];
  };
  vehicleImages: {
    images: {
      key: string;
      url: string;
      type: string;
    }[];
  };
  startedForDriveLocation: {
    latitude: number;
    longitude: number;
    timestamp: string;
  } | null;
  reachedDriveLocation: {
    latitude: number;
    longitude: number;
    timestamp: string;
  } | null;
  
  driveCompletedLocation: {
    latitude: number;
    longitude: number;
    timestamp: string;
  } | null;
  driveStartedLocation: {
    latitude: number;
    longitude: number;
    timestamp: string;
  } | null;
  mediaConsent: {
    socialMedia: boolean;
    promotionalMaterial: boolean;
    consentDate: Date;
  };
  feedback: {
    questions: {
      key: string;
      question: string;
      answer: string;
    }[];
  };
  socialMediaHandles: {
    network: 'INSTAGRAM' | 'FACEBOOK' | 'LINKEDIN' | 'TWITTER';
    handle: string;
  }[];
  isReferralMessageSent: boolean;
  status: string;
  driveStartedAt: Date;
  driveCompletedAt: Date;
}

export const driveExperienceApi = createApi({
  reducerPath: 'driveExperienceApi',
  baseQuery,
  tagTypes: ['DriveExperience'],
  endpoints: (builder) => ({
    initialize: builder.mutation<DriveExperience, string>({
      query: (bookingNumber) => createPostRequest({ endpoint: `drive-experience/initialize/${bookingNumber}` })(
        {
            bookingNumber
        }
      ),
      invalidatesTags: ['DriveExperience'],
    }),

    resendOTP: builder.mutation<DriveExperience, string>({
      query: (bookingNumber) => createPostRequest({ endpoint: `drive-experience/resend-otp/${bookingNumber}` })({}),
      invalidatesTags: ['DriveExperience'],
    }),

    verifyOTP: builder.mutation<DriveExperience, { bookingNumber: string; otp: string }>({
      query: ({ bookingNumber, otp }) => createPostRequest({ 
        endpoint: `drive-experience/verify-otp?bookingNumber=${bookingNumber}&otp=${otp}` 
      })({}),
      invalidatesTags: ['DriveExperience'],
    }),

    uploadDrivingLicense: builder.mutation<DriveExperience, { bookingNumber: string; licenseUrl: string }>({
      query: ({ bookingNumber, licenseUrl }) => createPutRequest({ 
        endpoint: `drive-experience/driving-license?bookingNumber=${bookingNumber}` 
      })({ licenseUrl }),
      invalidatesTags: ['DriveExperience'],
    }),

    acceptTerms: builder.mutation<DriveExperience, string>({
      query: (bookingNumber) => createPutRequest({ 
        endpoint: `drive-experience/accept-terms?bookingNumber=${bookingNumber}` 
      })({}),
      invalidatesTags: ['DriveExperience'],
    }),

    checkin: builder.mutation<DriveExperience, { 
      bookingNumber: string; 
      latitude?: number | null; 
      longitude?: number | null; 
    }>({
      query: ({ bookingNumber, latitude, longitude }) => createPutRequest({ 
        endpoint: `drive-experience/checkin?bookingNumber=${bookingNumber}` 
      })({ latitude, longitude }),
      invalidatesTags: ['DriveExperience'],
    }),

    vehicleChecklist: builder.mutation<DriveExperience, { 
      bookingNumber: string;
      questions: {
        key: string;
        question: string;
        answer: string;
        type: string;
      }[];
    }>({
      query: ({ bookingNumber, questions }) => createPutRequest({ 
        endpoint: `drive-experience/vehicle-checklist?bookingNumber=${bookingNumber}` 
      })({ questions }),
      invalidatesTags: ['DriveExperience'],
    }),

    vehicleImages: builder.mutation<DriveExperience, { 
      bookingNumber: string;
      images: {
        key: string;
        type: string;
        url: string;
      }[];
    }>({
      query: ({ bookingNumber, images }) => createPostRequest({ 
        endpoint: `drive-experience/vehicle-images?bookingNumber=${bookingNumber}` 
      })({ images }),
      invalidatesTags: ['DriveExperience'],
    }),
    
    startedForDriveLocation: builder.mutation<DriveExperience, { 
      bookingNumber: string;
      latitude: number;
      longitude: number;
    }>({
      query: ({ bookingNumber, latitude, longitude }) => createPostRequest({ 
        endpoint: `drive-experience/started-for-drive-location?bookingNumber=${bookingNumber}` 
      })({ 
        latitude: Number(latitude), 
        longitude: Number(longitude)
      }),
      invalidatesTags: ['DriveExperience'],
    }),

    reachedDriveLocation: builder.mutation<DriveExperience, { 
      bookingNumber: string;
      latitude: number;
      longitude: number;
    }>({
      query: ({ bookingNumber, latitude, longitude }) => createPostRequest({ 
        endpoint: `drive-experience/reached-started-location?bookingNumber=${bookingNumber}` 
      })({ latitude, longitude }),
      invalidatesTags: ['DriveExperience'],
    }),

    driveAudioRecording: builder.mutation<DriveExperience, { bookingNumber: string; audioUrl: string }>({
      query: ({ bookingNumber, audioUrl }) => createPostRequest({ 
        endpoint: `drive-experience/drive-audio-recording?bookingNumber=${bookingNumber}` 
      })({ audioUrl }),
      invalidatesTags: ['DriveExperience'],
    }),


    uploadMedia: builder.mutation<DriveExperience, { bookingNumber: string; images: string[]; videos: string[] }>({
      query: ({ bookingNumber, ...body }) => createPostRequest({ 
        endpoint: `drive-experience/upload-media?bookingNumber=${bookingNumber}` 
      })(body),
      invalidatesTags: ['DriveExperience'],
    }),

    updateMediaConsent: builder.mutation<DriveExperience, { 
      bookingNumber: string; 
      socialMedia: boolean; 
      promotionalMaterial: boolean; 
    }>({
      query: ({ bookingNumber, ...body }) => createPutRequest({ 
        endpoint: `drive-experience/media-consent?bookingNumber=${bookingNumber}` 
      })(body),
      invalidatesTags: ['DriveExperience'],
    }),

    submitFeedback: builder.mutation<DriveExperience, { 
      bookingNumber: string; 
      questions: { key: string; question: string; answer: string }[] 
    }>({
      query: ({ bookingNumber, ...body }) => createPostRequest({ 
        endpoint: `drive-experience/feedback?bookingNumber=${bookingNumber}` 
      })(body),
      invalidatesTags: ['DriveExperience'],
    }),

    updateSocialMediaHandles: builder.mutation<DriveExperience, { 
      bookingNumber: string; 
      handles: { network: string; handle: string }[] 
    }>({
      query: ({ bookingNumber, handles }) => createPutRequest({ 
        endpoint: `drive-experience/social-media-handles?bookingNumber=${bookingNumber}` 
      })(handles),
      invalidatesTags: ['DriveExperience'],
    }),

    markReferralSent: builder.mutation<DriveExperience, string>({
      query: (bookingNumber) => createPutRequest({ 
        endpoint: `drive-experience/mark-referral-sent?bookingNumber=${bookingNumber}` 
      })({
        bookingNumber
      }),
      invalidatesTags: ['DriveExperience'],
    }),

    updateStatus: builder.mutation<DriveExperience, { bookingNumber: string; status: string }>({
      query: ({ bookingNumber, status }) => createPutRequest({ 
        endpoint: `drive-experience/status?bookingNumber=${bookingNumber}` 
      })({ status }),
      invalidatesTags: ['DriveExperience'],
    }),

    getBybookingNumber: builder.query<DriveExperience, string>({
      query: (bookingNumber) => createGetRequest({ 
        endpoint: `drive-experience/${bookingNumber}` 
      })({
        bookingNumber
      }),
      providesTags: ['DriveExperience'],
    }),

    getAll: builder.query<DriveExperience[], Record<string, any>>({
      query: (filters) => createGetRequest({ 
        endpoint: 'drive-experience' 
      })(filters),
      providesTags: ['DriveExperience'],
    }),
 
    updatePickupTime: builder.mutation<BookedAssetResp, { bookingNumber: string; pickupTime: string }>({
      query: ({ bookingNumber, pickupTime }) => createPutRequest({ 
        endpoint: `order/product-experience-booking/${bookingNumber}/update-pickup-time` 
      })({ pickupTime }),
      invalidatesTags: ['DriveExperience'],
    }),
    triggerL2Invite: builder.mutation<DriveExperience, string>({
      query: (bookingNumber) => createPostRequest({ 
        endpoint: `order/product-experience-booking/${bookingNumber}/send-l2-invite` 
      })({}),
      invalidatesTags: ['DriveExperience'],
    }),
  }),
});

export const {
  useInitializeMutation,
  useVerifyOTPMutation,
  useUploadDrivingLicenseMutation,
  useAcceptTermsMutation,
  useUploadMediaMutation,
  useUpdateMediaConsentMutation,
  useSubmitFeedbackMutation,
  useUpdateSocialMediaHandlesMutation,
  useMarkReferralSentMutation,
  useUpdateStatusMutation,
  useGetBybookingNumberQuery,
  useGetAllQuery,
  useResendOTPMutation,
  useUpdatePickupTimeMutation,
  useTriggerL2InviteMutation,
  useCheckinMutation,
  useVehicleChecklistMutation,
  useVehicleImagesMutation,
  useStartedForDriveLocationMutation,
  useReachedDriveLocationMutation,
  useDriveAudioRecordingMutation

  
} = driveExperienceApi; 
