'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { APPLICATION_ENDPOINTS } from '@/constants';
import { useAppSelector } from './storeHook';

function withAuth<T>(Component: React.FC<T>, additionalProps?: any) {
  function WrappedComponent(props: T) {
    const router = useRouter();
    const { isLoggedIn } = useAppSelector((state) => state.loggedInUser);
    useEffect(() => {
      if (!isLoggedIn) {
        router.push(APPLICATION_ENDPOINTS.HOME);
        return;
      }
    }, [isLoggedIn]);

    return <Component {...props} {...additionalProps} />;
  }
  WrappedComponent.displayName = `withAuth(${
    Component.displayName || Component.name || 'withAuth'
  })`;

  return WrappedComponent;
}
export default withAuth;
