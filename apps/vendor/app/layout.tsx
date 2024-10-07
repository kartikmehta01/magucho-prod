'use client';

import 'assets/style/common.module';

import LoadingSpinner from '@/components/LoadingSpinner';
import PageCheck from '@/features/authentication/components/PageCheck';
import { PersistGate } from 'redux-persist/integration/react';
import { StoreProvider } from '@/provider';
import { ToastContainer } from 'react-toastify';
import { VENDOR_ENDPOINTS } from 'constants/endpoints';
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
  }, [isRedirect, redirectTo, router]);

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
              !(pathname === VENDOR_ENDPOINTS.NEW_PASSWORD) ? (
              <PageCheck>{children}</PageCheck>
            ) : (
              children
            )}
          </PersistGate>
        </StoreProvider>
      </body>
    </html>
  );
}
