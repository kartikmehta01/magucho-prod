import {
  ADMIN_ENDPOINTS,
  APPLICATION_ENDPOINTS,
  STEPPER_DATA_ADMIN,
  STEPPER_DATA_PROFILE_VENDOR,
  STEPPER_DATA_VENDOR,
  VENDOR_ENDPOINTS,
  VENDOR_SIDE_BAR_DATA,
  authType,
} from '@/constants';
import { ReactNode, useCallback, useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../hooks/storeHook';
import { useClientRouter } from '../../../hooks/useClientRouter';
import Header from '@/features/vendor/components/Header';
import OnboardingLeft from './OnBoardingLeft';
import ProfileInfoSteps from '@/features/vendor/ProfileInfo';
import { ROLES } from '../types';
import { RequestManagementStatus } from '@/features/admin/types';
import SetPassword from './SetPassword';
import Sidebar from '@/features/vendor/components/Sidebar';
import VendorInfo from '@/components/VendorInfo';
import { getAppCookie } from 'lib/helper/session.helper';
import { handleTokenExpiration } from 'lib/helper/functional';
import { isDesktop } from 'react-device-detect';
import jwtDecode from 'jwt-decode';
import { setVendorApproved } from '@/segments/vendor.Slice';

interface PageCheckProps {
  children: ReactNode | null;
}

export default function PageCheck({ children }: PageCheckProps) {
  const [isClient, setIsClient] = useState(false);

  // Use useEffect to detect if we're on client side
  useEffect(() => {
    setIsClient(true);
  }, []);

  // If not on client side, return children directly to avoid router issues
  if (!isClient) {
    return <>{children}</>;
  }

  // If on client side, render the client component
  return <PageCheckWithRouter children={children} />;
}

// This component only renders on the client side, so we can safely use the router
function PageCheckWithRouter({ children }: PageCheckProps) {
  // Use our custom router hook that only runs on client side
  const { pathname, isReady, push } = useClientRouter();
  
  const { user, isLoggedIn } = useAppSelector((state) => state.loggedInUser);
  const { vendorStatus, isVendorApproved } = useAppSelector(
    (state) => state.VendorSlice,
  );
  const token = getAppCookie('authOptions:token');
  const refreshAccessToken = useCallback(async () => {
    await handleTokenExpiration({
      accessToken: token as string,
      isSetToken: true,
      isForceFullyRefreshToken: true,
    });
  }, [token]);
  const dispatch = useAppDispatch();
  const isProfileInfo = pathname.includes(VENDOR_ENDPOINTS.PROFILEINFO);
  const isAdminVendorRegistration = pathname.includes(
    ADMIN_ENDPOINTS.VENDOR_REGISTRATION.HOME,
  );
  const parseToken = useCallback(() => {
    try {
      const decodedToken = jwtDecode(token as string);
      return decodedToken;
    } catch (error) {
      return {} as any;
    }
  }, [token]);
  
  useEffect(() => {
    if (
      token &&
      vendorStatus === RequestManagementStatus.APPROVED &&
      !isVendorApproved
    ) {
      const parsedToken = parseToken();
      if (!parsedToken?.companies?.[0]?.isApproved) {
        refreshAccessToken();
      }
      dispatch(setVendorApproved(true));
    }
    if (
      !isDesktop &&
      !pathname.includes(APPLICATION_ENDPOINTS.VENDOR_MOBILE_BOOKINGS) &&
      !(user.authType === authType.oneTimePassword) &&
      !(
        vendorStatus === RequestManagementStatus.INVITED &&
        user.authType !== authType.oneTimePassword
      ) &&
      vendorStatus !== RequestManagementStatus.SUBMITTED
    ) {
      if (isReady) {
        push(APPLICATION_ENDPOINTS.VENDOR_MOBILE_BOOKINGS);
      }
    }
  }, [isLoggedIn, pathname, vendorStatus, isReady, dispatch, isVendorApproved, token, push, user.authType]);

  if (user.authType === authType.oneTimePassword) {
    return (
      <div className="main-onboarding-container">
        <OnboardingLeft />
        <SetPassword />
      </div>
    );
  } else if (
    pathname === VENDOR_ENDPOINTS.ASSET_TERMS_CONDITIONS ||
    pathname === VENDOR_ENDPOINTS.TERMS_CONDITION
  ) {
    return (
      <div className="vendor-main-container">
        <Sidebar
          wantSidebar={
            vendorStatus === RequestManagementStatus.SUBMITTED ||
            vendorStatus === RequestManagementStatus.INVITED ||
            vendorStatus === RequestManagementStatus.INVITE_ACCEPTED
              ? false
              : true
          }
          wantStepper={false}
          SIDE_BAR_DATA={VENDOR_SIDE_BAR_DATA}
          STEPPER_DATA={
            isProfileInfo
              ? isAdminVendorRegistration
                ? STEPPER_DATA_ADMIN
                : STEPPER_DATA_PROFILE_VENDOR
              : STEPPER_DATA_VENDOR
          }
          isSubmitted={
            vendorStatus === RequestManagementStatus.SUBMITTED
          }
        />
        <Header role={ROLES.vendor} />
        <div className="vendor-container">{children}</div>
      </div>
    );
  } else if (
    (vendorStatus === RequestManagementStatus.INVITED ||
      vendorStatus === RequestManagementStatus.INVITE_ACCEPTED) &&
    user.authType !== authType.oneTimePassword
  ) {
    return (
      <div className="vendor-main-container">
        <Sidebar
          wantSidebar={false}
          wantStepper={true}
          STEPPER_DATA={STEPPER_DATA_PROFILE_VENDOR}
        />
        <Header role={ROLES.vendor} />
        <div className="vendor-container">{<ProfileInfoSteps />}</div>
      </div>
    );
  } else if (vendorStatus === RequestManagementStatus.SUBMITTED) {
    return (
      <div className="vendor-main-container">
        <Sidebar
          wantSidebar={false}
          wantStepper={false}
          STEPPER_DATA={STEPPER_DATA_ADMIN}
          isSubmitted={true}
        />
        <Header role={ROLES.vendor} />
        <div className="vendor-container">
          {/* Rendered profile submitted details component  */}
          {<VendorInfo role={ROLES.vendor} />}
        </div>
      </div>
    );
  } else {
    return (
      <>
        {!isDesktop ? (
          children
        ) : (
          <div className="vendor-main-container">
            <Sidebar
              wantStepper={
                pathname.includes(
                  VENDOR_ENDPOINTS.ASSET_MANAGMENT.CREATE.BASE,
                ) || pathname.includes(VENDOR_ENDPOINTS.PROFILEINFO)
              }
              SIDE_BAR_DATA={VENDOR_SIDE_BAR_DATA}
              STEPPER_DATA={
                isProfileInfo
                  ? isAdminVendorRegistration
                    ? STEPPER_DATA_ADMIN
                    : STEPPER_DATA_PROFILE_VENDOR
                  : STEPPER_DATA_VENDOR
              }
            />
            <Header role={ROLES.vendor} />
            <div className="vendor-container">{children}</div>
          </div>
        )}
      </>
    );
  }
}
