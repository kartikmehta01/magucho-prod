'use client';

import { createContext, useContext, useState } from 'react';
import { persister, store } from '@/store';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { PersistGate } from 'redux-persist/integration/react';
import { Provider } from 'react-redux';
import configureAxios from '@/service/configAxios';

interface AppContextType {
  campaignCode: string | null;
  setCampaignCode: (code: string | null) => void;
}

const AppContext = createContext<AppContextType>(null as any); // Changed to avoid null type

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within a StoreProvider');
  }
  return context;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  configureAxios();

  const [campaignCode, setCampaignCode] = useState<string | null>(null);

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persister}>
        <GoogleOAuthProvider
          clientId={String(process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID)}
        >
          <AppContext.Provider value={{ campaignCode, setCampaignCode }}>
            {children}
          </AppContext.Provider>
        </GoogleOAuthProvider>
      </PersistGate>
    </Provider>
  );
}
