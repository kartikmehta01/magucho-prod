import { configureStore } from '@reduxjs/toolkit';
import { kycApi } from '@/service/kycApi';

// ... existing imports and store configuration ...

export const store = configureStore({
  reducer: {
    // ... existing reducers ...
    [kycApi.reducerPath]: kycApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      // ... existing middleware ...
      kycApi.middleware,
    ),
}); 