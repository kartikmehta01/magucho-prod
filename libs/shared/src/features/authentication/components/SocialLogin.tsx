'use client';

import { FACEBOOK_COLOR, GOOGLE } from '@/assets/images';

import CustomImage from 'elements/ImageWithPlaceholder';
import FacebookLogin from '@greatsumini/react-facebook-login';
import Link from 'next/link';
import { loginUser } from '@/segments/loggedInUser.Slice';
import { setModal } from 'store/segments/modal.Slice';
import { setTokenHeader } from '@/service/api';
import { showToast } from '@/toast';
import { useAppDispatch } from 'hooks/storeHook';
import { useEffect } from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import { useSocialLoginMutation } from '@/features/authentication/services/authApi';

export type SocialLoginProp = {
  hide?(isRedirect?: boolean): void;
};

export default function SocialLogin({ hide }: SocialLoginProp) {
  const dispatch = useAppDispatch();
  const [socialLogin, response] = useSocialLoginMutation();
  const socialGoogleLoginSuccess = (credentialResponse: any) => {
    socialLogin({
      authToken: credentialResponse.access_token,
      authType: 'GOOGLE',
    });
  };

  const socialFacebookLoginSuccess = (response: any) => {
    socialLogin({
      authToken: response.accessToken,
      authType: 'FACEBOOK',
    });
  };

  const onError = () => {
    showToast('Error login!', 'error');
  };

  const login = useGoogleLogin({
    onSuccess: socialGoogleLoginSuccess,
    onError,
  });

  useEffect(() => {
    if (response.isError) {
      if ('data' in response.error) {
        showToast(response.error?.data?.message, 'error');
      }
    }
    if (response.isSuccess) {
      setTokenHeader('authOptions:token', response.data.data.accessToken);
      setTokenHeader(
        'authOptions:refreshToken',
        response.data.data.refreshToken,
      );
      dispatch(loginUser());
      dispatch(setModal(false));
    }
  }, [response]);

  return (
    <div className="login-social-links">
      <Link
        href="#"
        onClick={(e) => {
          e.preventDefault();
          login();
        }}
      >
        <CustomImage src={GOOGLE} alt="Google" width={48} height={48} />
      </Link>
      <FacebookLogin
        appId={String(process.env.NEXT_PUBLIC_FACEBOOK_APP_ID)}
        onSuccess={socialFacebookLoginSuccess}
        onFail={onError}
        render={({ onClick }) => (
          <Link href={'#'} title="Sign in with Facebook" onClick={onClick}>
            <CustomImage
              src={FACEBOOK_COLOR}
              alt="Facebook"
              width={48}
              height={48}
            />
          </Link>
        )}
      />
      {/* <Link href={'/'} title='Sign in with Twitter'>
                <CustomImage
                    src={TWITTER}
                    alt='Twitter'
                    width={48}
                    height={48}
                />
            </Link> */}
    </div>
  );
}
