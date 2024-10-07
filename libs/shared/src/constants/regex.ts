export const PASSWORD_MATCH_REGEX =
  /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]+$/;
export const PASSWORD_LENGTH_REGEX = /^.{8,}$/;
export const PHONE_HYPHEN_REGEX = '^[A-Za-z0-9\\-\\s]+$';
export const DEFAULT_INPUT = /^\s+/g;
export const USERNAME_REGEX = / /g;
export const EMAIL =
  // eslint-disable-next-line no-useless-escape
  /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
export const ALLOW_ONLYALPHANUMERIC_REGEX = /^[a-zA-Z0-9_]+$/;
export const DURATION_REGEX = /^(\d{1,2}(:\d{1,2})?)?$/;
export const POSTAL_CODE_REGEX = /^[1-9]{1}[0-9]{2}\s{0,1}[0-9]{3}$/;
