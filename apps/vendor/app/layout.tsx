'use client';

import 'assets/style/common.module';

import LoadingSpinner from '@/components/LoadingSpinner';
import PageCheck from '@/features/authentication/components/PageCheck';
import { PersistGate } from 'redux-persist/integration/react';
import { StoreProvider } from '@/provider';
import { ToastContainer } from 'react-toastify';
import { VENDOR_ENDPOINTS } from 'constants/endpoints';
import { persister } from '@/store';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import useVendorAuthentiction from 'hooks/useVendorAuthentiction';

// Safe navigation component that doesn't use useRouter directly in component body
const RouterHandler = ({ pathname, children }: { pathname: string | null, children: React.ReactNode }) => {
  // Set a default pathname for safety
  const safePath = pathname || '/';
  const [isRedirect, redirectTo] = useVendorAuthentiction(safePath);
  const [isHandlingRedirect, setIsHandlingRedirect] = useState(false);
  
  // Handle redirection safely with window.location
  useEffect(() => {
    if (isRedirect && !isHandlingRedirect) {
      setIsHandlingRedirect(true);
      // Use window.location instead of useRouter to avoid router mounting issues
      window.location.href = redirectTo;
    }
  }, [isRedirect, redirectTo, isHandlingRedirect]);

  if (isRedirect || isHandlingRedirect) {
    return <LoadingSpinner />;
  }

  if (isRedirect === null) {
    return <LoadingSpinner />;
  } 
  
  // Now we can safely use safePath which is guaranteed to have a value
  if (!safePath.startsWith('/auth') && !(safePath === VENDOR_ENDPOINTS.NEW_PASSWORD)) {
    return <PageCheck>{children}</PageCheck>;
  }
  
  return <>{children}</>;
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Handle case where pathname might be null
  const pathname = usePathname();
  
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <PersistGate loading={null} persistor={persister}>
            <ToastContainer />
            <RouterHandler pathname={pathname}>
              {children}
            </RouterHandler>
          </PersistGate>
        </StoreProvider>
      </body>
    </html>
  );
}
