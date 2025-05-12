"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { persister, store } from "@/store";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { PersistGate } from "redux-persist/integration/react";
import { Provider } from "react-redux";
import configureAxios from "@/service/configAxios";

interface Vehicle {
  productId: string;
  slug: string;
  name: string;
  image: string;
  range: string;
  description: string;
  count: number;
  projectedRangeText: string;
}
interface AppContextType {
  campaignCode: string | null;
  setCampaignCode: (code: string | null) => void;
  vehicles: Vehicle[];
  setVehicles: (vehicles: Vehicle[]) => void;
  bookingNumber: string | null;
  setBookingNumber: (bookingNumber: string | null) => void;
  isSecretaryFlow: boolean;
  setIsSecretaryFlow: (isSecretaryFlow: boolean) => void;
}

const AppContext = createContext<AppContextType>(null as any); // Changed to avoid null type

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within a StoreProvider");
  }
  return context;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  configureAxios();

  const [campaignCode, setCampaignCode] = useState<string | null>(null);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [bookingNumber, setBookingNumber] = useState<string | null>(null);
  const [isSecretaryFlow, setIsSecretaryFlow] = useState(false);
  const [mountOAuth, setMountOAuth] = useState(false);
  
  useEffect(() => {
    const bookingNumber = typeof window !== "undefined" ? localStorage.getItem("bookingNumber") : null;
    setBookingNumber(bookingNumber || null);
  }, []);
  
  // Only mount GoogleOAuthProvider on client side after a slight delay
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Small delay to ensure window is fully loaded
      const timer = setTimeout(() => {
        setMountOAuth(true);
      }, 1000);
      
      return () => clearTimeout(timer);
    }
  }, []);

  // Create the context value
  const contextValue = {
    campaignCode, 
    setCampaignCode, 
    vehicles, 
    setVehicles, 
    bookingNumber, 
    setBookingNumber, 
    isSecretaryFlow, 
    setIsSecretaryFlow
  };

  // Render content based on whether we should mount OAuth provider
  const content = mountOAuth ? (
    <GoogleOAuthProvider
      clientId={String(process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID)}
    >
      <AppContext.Provider value={contextValue}>
        {children}
      </AppContext.Provider>
    </GoogleOAuthProvider>
  ) : (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persister}>
        {content}
      </PersistGate>
    </Provider>
  );
}
