'use client';
import { useEffect } from 'react';
import { useAppSelector } from './storeHook';
import usePrevious from './usePrevious';

const useOnLogout = (onLogoutTrigger?: () => void) => {
  const { isLoggedIn } = useAppSelector((state) => state.loggedInUser);
  const previousLoginState = usePrevious(isLoggedIn);

  useEffect(() => {
    if (
      previousLoginState !== isLoggedIn &&
      previousLoginState !== undefined &&
      onLogoutTrigger
    ) {
      onLogoutTrigger();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoggedIn, previousLoginState]);
};
export default useOnLogout;
