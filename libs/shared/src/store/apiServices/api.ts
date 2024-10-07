import { AuthJWT } from '@/features/authentication/types';
import axios from 'axios';
import jwt_decode from 'jwt-decode';
import { setAppCookies } from 'lib/helper/session.helper';
import { showToast } from '@/toast';

export function setTokenHeader(key: string, value: string) {
  if (value) {
    setAppCookies(key, value);
    axios.defaults.headers.common.Authorization = `Bearer ${value}`;
    const decoded: AuthJWT = jwt_decode(value);
    if (decoded.active_companyId) {
      setAppCookies('authOptions:companyId', decoded.active_companyId);
    }
  } else {
    delete axios.defaults.headers.common.Authorization;
  }
}

export function request(
  method: string,
  url: string,
  data: any,
  params: any,
  headers: any = {},
) {
  // url = process.env.NEXT_PUBLIC_API_BASE_URL + url;

  return new Promise((resolve, reject) =>
    axios({
      method,
      url,
      data,
      params,
      headers,
    })
      .then((res) => resolve(res.data))
      .catch((err) => {
        if (!err.response) {
          showToast('Something went wrong!', 'error');
        } else {
          showToast(err.response?.data.message, 'error');
        }
        return reject(
          err.response
            ? err.response.data
            : { message: 'Something went wrong' },
        );
      }),
  );
}
