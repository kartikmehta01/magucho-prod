import Header from '@/features/vendor/components/Header';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { RIGHTGREEN } from '@/assets/images';
import { ROLES } from '@/features/authentication/types';
import { useAppSelector } from '@/hooks';

export default function BookingHeader() {
  const { user } = useAppSelector((state) => state.loggedInUser);
  return (
    <div className="vendor-header">
      <h1 className="title">
        <span>Welcome,</span>
        <span>
          {user.firstName} {user.lastName && user.lastName}{' '}
          <ImageWithPlaceholder
            src={RIGHTGREEN}
            alt="Right"
            width={24}
            height={24}
          />
        </span>
      </h1>
      <Header role={ROLES.vendor} withName={false} />
    </div>
  );
}
