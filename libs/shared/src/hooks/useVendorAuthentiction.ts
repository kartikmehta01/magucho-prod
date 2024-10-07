'use client';

import { useEffect, useState } from 'react';

import { COMMON_APPLICATION_ENDPOINTS } from '../constants/endpoints';
import { getStingCookes } from '../lib/helper/session.helper';

export default function useVendorAuthentiction(
  currentPath: string,
): [boolean | null, string] {
  const [isRedirect, setIsRedirect] = useState<boolean | null>(null);
  const [redirectTo, setRedirectTo] = useState('');
  useEffect(() => {
    const authOptions = getStingCookes('authOptions:token');
    if (
      !authOptions &&
      currentPath !== COMMON_APPLICATION_ENDPOINTS.FORGOT_PASSWORD &&
      currentPath !== COMMON_APPLICATION_ENDPOINTS.NEW_PASSWORD
    ) {
      setIsRedirect(currentPath !== COMMON_APPLICATION_ENDPOINTS.LOGIN);
      setRedirectTo(COMMON_APPLICATION_ENDPOINTS.LOGIN);
    } else {
      setIsRedirect(false);
      if (
        authOptions &&
        (currentPath === COMMON_APPLICATION_ENDPOINTS.LOGIN ||
          currentPath === COMMON_APPLICATION_ENDPOINTS.FORGOT_PASSWORD)
      ) {
        setIsRedirect(true);
        setRedirectTo(COMMON_APPLICATION_ENDPOINTS.DASHBOARD);
      }
    }
  }, [currentPath]);

  return [isRedirect, redirectTo];
}
