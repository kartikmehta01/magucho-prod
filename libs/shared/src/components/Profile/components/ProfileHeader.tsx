import { loginUser, setCurrentUser } from '@/segments/loggedInUser.Slice';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';
import { useCallback, useState } from 'react';

import { Card } from '@/React-Bootstrap';
import { ImageUpload } from 'types/image';
import ImageUploadWithCroper from '@/components/ImageUploadWithCroper';
import Link from 'next/link';
import ProfilePic from '../ProfilePic';
import { UploadCategory } from '@/types';
import useResponse from 'hooks/useResponse';
import { useUpdateProfileMutation } from '@/service/userApi';

const ProfileHeader = () => {
  const [showImageUpload, setShowImageUpload] = useState<boolean>(false);
  const [localImageUploadState, setLocalImageUploadState] =
    useState<string>('');
  const [updateProfile, response] = useUpdateProfileMutation();
  const { user } = useAppSelector((state) => state.loggedInUser);
  const showProfileUpdateModal = useCallback((e: any) => {
    e.preventDefault();
    setShowImageUpload(true);
  }, []);
  const dispatch = useAppDispatch();

  const submitProfilePic = useCallback((value: ImageUpload) => {
    setLocalImageUploadState(value?.preview ?? '');
    const body = {
      profilePic: {
        basePath: value.basePath,
        fileName: value.fileName,
        publicUrl: value.publicUrl,
      },
    };
    updateProfile(body);
  }, []);

  useResponse({
    response: response,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: () => {
      dispatch(
        setCurrentUser({
          ...user,
          profilePic: {
            ...user.profilePic,
            publicUrl: localImageUploadState || user?.profilePic?.publicUrl,
          },
        }),
      );
    },
  });

  return (
    <Card>
      <div className="photo-section">
        <div className="user-image">
          <div className="user-badge">
            <ProfilePic user={user} />
          </div>
        </div>
        <Link
          href={'#'}
          onClick={showProfileUpdateModal}
          className="add-photo"
          title="Add Photo"
        >
          {user?.profilePic?.publicUrl ? 'Update Photo' : 'Add Photo'}
        </Link>
        <ImageUploadWithCroper
          groupTag={'profilePic'}
          modalTitle="Profile Picture"
          show={showImageUpload}
          aspectRatio={4 / 4}
          hide={() => setShowImageUpload(false)}
          setImagePath={submitProfilePic}
          hideAlt={true}
          hideIsPrimary={true}
          hideName={true}
          UploadCategory={UploadCategory.PROFILE_IMAGE}
          isFirstImage={false}
        />
      </div>
    </Card>
  );
};

export default ProfileHeader;
