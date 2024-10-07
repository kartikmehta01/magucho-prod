import { Card } from '@/React-Bootstrap';
import SetPasswordForm from '@/components/Profile/SetPasswordForm';
import UpdatePasswordForm from '@/components/Profile/UpdatePasswordForm';
import { authType } from 'constants/static';
import { useAppSelector } from 'hooks/storeHook';
export const SecurityDetails = () => {
  const { user } = useAppSelector((state) => state.loggedInUser);

  return (
    <Card className="security-header-container">
      <Card.Title>Security Details</Card.Title>
      {user.authType === authType.password ? (
        <UpdatePasswordForm />
      ) : (
        <SetPasswordForm />
      )}
    </Card>
  );
};
