export type Signup = {
  firstName: string;
  lastName?: string;
  email: string;
  password: string;
  countryCode?: string;
  contactNumber?: string;
  dateOfBirth: string;
};

export type LoginForm = {
  email?: string;
  contactNumber?: string;
  countryCode?: string;
  password: string;
  role?: string;
  extendExpiry?: boolean;
};

export type SocialLogin = {
  authType: string;
  authToken: string;
};

export type NewPassword = {
  token: string;
  password: string;
};
export enum ROLES {
  user = 'USER',
  companyAdmin = 'COMPANY_ADMIN',
  vendor = 'VENDOR',
  admin = 'ADMIN',
  mentor = 'MENTOR',
}

export interface Company {
  id: string;
  name: string;
  roles: ROLES[];
}

export interface AuthJWT {
  id: string;
  email: string;
  active_role?: ROLES;
  active_companyId?: string;
  companies?: Company[];
  iat: number;
  exp: number;
  tokenId?: string;
  userId?: string;
}

export type ResetPasswordReq = {
  email: string;
  role?: ROLES;
};
export type SetPassword = {
  newPassword: string;
};
