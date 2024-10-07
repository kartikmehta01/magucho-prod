'use client';

import 'assets/style/font.scss';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-multi-carousel/lib/styles.css';
import 'react-toastify/dist/ReactToastify.css';

import { ADMIN_SIDE_BAR_DATA, STEPPER_DATA_ADMIN } from 'constants/static';

import { ADMIN_ENDPOINTS } from 'constants/endpoints';
import Header from '@/features/vendor/components/Header';
import LoadingSpinner from '@/components/LoadingSpinner';
import PageCheckAdmin from '@/features/authentication/components/PageCheckAdmin';
import { PersistGate } from 'redux-persist/integration/react';
import { ROLES } from '@/features/authentication/types';
import Sidebar from '@/features/vendor/components/Sidebar';
// import { AppProgressBar as ProgressBar } from 'next-nprogress-bar';
import { StoreProvider } from '@/provider';
import { ToastContainer } from 'react-toastify';
import { persister } from '@/store';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/navigation';
import useVendorAuthentiction from 'hooks/useVendorAuthentiction';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isRedirect, redirectTo] = useVendorAuthentiction(pathname);
  useEffect(() => {
    if (isRedirect) {
      router.push(redirectTo);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRedirect, redirectTo]);

  if (isRedirect) {
    return null;
  }

  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <PersistGate loading={null} persistor={persister}>
            <ToastContainer />
            {isRedirect === null ? (
              <LoadingSpinner />
            ) : !pathname.startsWith('/auth') &&
              !(pathname === ADMIN_ENDPOINTS.NEW_PASSWORD) ? (
              <div className="vendor-main-container">
                <PageCheckAdmin>
                  <Sidebar
                    wantStepper={pathname.includes('/vendor/registration')}
                    SIDE_BAR_DATA={ADMIN_SIDE_BAR_DATA}
                    STEPPER_DATA={STEPPER_DATA_ADMIN}
                  />
                </PageCheckAdmin>
                <Header role={ROLES.admin} />
                <div className="vendor-container">{children}</div>
              </div>
            ) : (
              children
            )}
          </PersistGate>
        </StoreProvider>
      </body>
    </html>
  );
}
