import { deleteCookie, getCookie, setCookie } from 'cookies-next';
import moment from 'moment';

export const setAppCookies = (key: string, value: string, options?: any) =>
  setCookie(key, value, {
    maxAge: moment().add(8, 'd').valueOf(),
  });
export const getStingCookes = (key: string): string =>
  String(getCookie(key) ? getCookie(key) : '');
export const getAppCookie = (key: string) => getCookie(key);
export const deleteAppCookie = (key: string) => deleteCookie(key);
