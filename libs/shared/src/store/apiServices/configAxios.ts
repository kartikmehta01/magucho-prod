import { deleteAppCookie, getAppCookie } from '../../lib/helper/session.helper';

import axios from 'axios';
import { handleTokenExpiration } from 'lib/helper/functional';

const configureAxios = async () => {
  axios.defaults.baseURL = process.env.NEXT_PUBLIC_API_BASE_URL;
  axios.defaults.headers.common.Authorization = `Bearer ${await getAppCookie(
    'authOptions:token',
  )}`;
  axios.defaults.headers.patch['Content-Type'] = 'application/json';

  axios.interceptors.request.use(
    async (request) => {
      const token = await getAppCookie('authOptions:token');
      const newToken = await handleTokenExpiration({
        accessToken: token as string,
      });
      if (newToken) {
        request.headers.Authorization = `Bearer ${newToken}`;
        axios.defaults.headers.common.Authorization = `Bearer ${newToken}`;
      }
      return request;
    },
    (error) => {
      console.error('Request error:', error);
      return Promise.reject(error);
    },
  );

  axios.interceptors.response.use(
    (response) => response,
    (error) => {
      const status = error.response ? error.response.status : null;
      if (status === 401) {
        deleteAppCookie('persist:root');
        deleteAppCookie('authOptions:token');
        deleteAppCookie('authOptions:refreshToken');
      }
      return Promise.reject(error);
    },
  );
};

export default configureAxios;
