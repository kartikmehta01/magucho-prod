import {
  BaseQueryFn,
  FetchArgs,
  fetchBaseQuery,
} from '@reduxjs/toolkit/query/react';
import { LogoutHandler, handleTokenExpiration } from 'lib/helper/functional';

import { PlatformError } from '@/types';
import { getAppCookie } from 'lib/helper/session.helper';

export const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL,

  prepareHeaders: async (headers) => {
    const token: any = getAppCookie('authOptions:token');
    const refreshToken: any = getAppCookie('authOptions:refreshToken');
    let newToken = '';
    
    try {
      if (token) {
        newToken = await handleTokenExpiration({ 
          accessToken: token as string,
          refToken: refreshToken as string
        });
      }
    } catch (error) {
      if (token && error) {
        LogoutHandler(true);
        throw new Error('Session Expired');
      }
    }

    if (newToken) {
      headers.set('authorization', `Bearer ${newToken}`);
    } else if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }

    headers.set('cache', 'no-store');
    headers.set('Cache-control', 'no-store, max-age=0');
    return headers;
  },
  responseHandler: async (response) => {
    if (response?.status === 401) {
      const token = getAppCookie('authOptions:token');
      if (window && token) {
        LogoutHandler(true);
      }
    }
    const data = await response.json();
    return data;
  },
}) as BaseQueryFn<string | FetchArgs, unknown, PlatformError>;
