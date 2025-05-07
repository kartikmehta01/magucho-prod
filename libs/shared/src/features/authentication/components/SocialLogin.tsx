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
import { useEffect, useState } from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import { useSocialLoginMutation } from '@/features/authentication/services/authApi';

export type SocialLoginProp = {
  hide?(isRedirect?: boolean): void;
};

export default function SocialLogin({ hide }: SocialLoginProp) {
  const dispatch = useAppDispatch();
  const [socialLogin, response] = useSocialLoginMutation();
  const [isLoading, setIsLoading] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  
  // Track component mount state
  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);
  
  const socialGoogleLoginSuccess = (credentialResponse: any) => {
    if (!isMounted) return;
    setIsLoading(true);
    socialLogin({
      authToken: credentialResponse.access_token,
      authType: 'GOOGLE',
    });
  };

  const socialFacebookLoginSuccess = (response: any) => {
    if (!isMounted) return;
    setIsLoading(true);
    socialLogin({
      authToken: response.accessToken,
      authType: 'FACEBOOK',
    });
  };

  const onError = () => {
    if (!isMounted) return;
    setIsLoading(false);
    showToast('Error login!', 'error');
  };

  const login = useGoogleLogin({
    onSuccess: socialGoogleLoginSuccess,
    onError,
    flow: 'implicit', // Use implicit flow to reduce script dependencies
  });

  useEffect(() => {
    if (!isMounted) return;
    
    if (response.isError) {
      setIsLoading(false);
      if ('data' in response.error) {
        showToast(response.error?.data?.message, 'error');
      }
    }
    if (response.isSuccess) {
      setIsLoading(false);
      setTokenHeader('authOptions:token', response.data.data.accessToken);
      setTokenHeader(
        'authOptions:refreshToken',
        response.data.data.refreshToken,
      );
      dispatch(loginUser());
      dispatch(setModal(false));
    }
  }, [response, isMounted]);

  return (
    <div className="login-social-links">
      <Link
        href="#"
        onClick={(e) => {
          e.preventDefault();
          if (!isLoading) login();
        }}
        className={isLoading ? "disabled" : ""}
        style={isLoading ? { opacity: 0.6, pointerEvents: 'none' } : {}}
      >
        <CustomImage src={GOOGLE} alt="Google" width={48} height={48} />
      </Link>
      <FacebookLogin
        appId={String(process.env.NEXT_PUBLIC_FACEBOOK_APP_ID)}
        onSuccess={socialFacebookLoginSuccess}
        onFail={onError}
        render={({ onClick }) => (
          <Link 
            href={'#'} 
            title="Sign in with Facebook" 
            onClick={(e) => {
              e.preventDefault();
              if (!isLoading && typeof onClick === 'function') onClick();
            }}
            className={isLoading ? "disabled" : ""}
            style={isLoading ? { opacity: 0.6, pointerEvents: 'none' } : {}}
          >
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
