import { cookies } from 'next/headers';
import { handleTokenExpiration } from './functional';

// Function to get a cookie
export const getServerAppCookie = (key: string): string => {
  const cookieStore = cookies();
  return cookieStore.get(key)?.value || '';
};

export const handleAndSetToken = async () => {
  const refreshToken = getServerAppCookie('authOptions:refreshToken');
  const accessToken = getServerAppCookie('authOptions:token');
  if (refreshToken && accessToken) {
    try {
      return await handleTokenExpiration({
        accessToken,
        isSetToken: false,
        isForceFullyRefreshToken: false,
        refToken: refreshToken,
      });
    } catch (error) {
      return '';
    }
  }
  return '';
};
