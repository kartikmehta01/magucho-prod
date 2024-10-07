import CustomImage from 'elements/ImageWithPlaceholder';
import { User } from '@/types';
import { memo } from 'react';
import { useAppSelector } from 'hooks/storeHook';

type ProfilePicProps = {
  user: User;
};
function ProfilePic({ user }: ProfilePicProps) {
  const { isLoggedIn } = useAppSelector((state) => state.loggedInUser);
  if (user?.profilePic?.publicUrl) {
    return (
      <CustomImage
        src={user.profilePic.publicUrl}
        height={50}
        width={50}
        alt={user?.firstName + ' ' + user?.lastName}
      />
    );
  }
  if (!isLoggedIn) {
    return null;
  }
  return (
    <div>
      {user?.firstName && user?.lastName
        ? user?.firstName[0] + user?.lastName[0]
        : user?.firstName[0] +
          user?.firstName[user?.firstName?.length - 1 ?? 0]}
    </div>
  );
}

export default memo(ProfilePic);
