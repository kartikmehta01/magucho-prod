'use client';

import { persister, store } from '@/store';

import { GoogleOAuthProvider } from '@react-oauth/google';
import { PersistGate } from 'redux-persist/integration/react';
import { Provider } from 'react-redux';
import configureAxios from '@/service/configAxios';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  configureAxios();
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persister}>
        <GoogleOAuthProvider
          clientId={String(process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID)}
        >
          {children}
        </GoogleOAuthProvider>
      </PersistGate>
    </Provider>
  );
}
