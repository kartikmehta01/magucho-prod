"use client";

import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { persistReducer, persistStore } from 'redux-persist';

import BusinessIndustrySlice from './segments/businessIndustry.slice';
import { CertificateApi } from './apiServices/certificateApi';
import { ConciergeManagementApi } from './apiServices/adminApiServices/conciergeManagement';
import { UsersManagementApi } from './apiServices/adminApiServices/usersManagement';
import { VendorAPI } from './apiServices/vendorApi';
import { VendorManagementApi } from './apiServices/adminApiServices/vendorManagement';
import VendorSlice from './segments/vendor.Slice';
import { assetActionsManagemntApi } from './apiServices/vendorApiServices/assetActionsManagement';
import { assetManagementVendor } from './apiServices/vendorApiServices/assestManagement';
import { assetScheduleAPI } from './apiServices/assetScheduleApi';
import { assetSearchAPI } from './apiServices/assetSearchApi';
import { authApi } from '@/features/authentication/services/authApi';
import { bookingAPI } from './apiServices/bookingApi';
import bookingSlice from './segments/booking.slice';
import { categoryAPI } from './apiServices/categoryApi';
import { companyAddressApi } from './apiServices/vendorApiServices/companyAddress';
import { companyContactsApi } from './apiServices/vendorApiServices/companyContacts';
import { dashboardAPI } from './apiServices/dashboardApi';
import { experienceAPI } from './apiServices/experienceApi';
import { faqApi } from './apiServices/faqApi';
import { kycManagementApi } from './apiServices/vendorApiServices/kycManagement';
import loadingSlice from './segments/loading.Slice';
import locationSlice from './segments/location.Slice';
import loggedInUser from './segments/loggedInUser.Slice';
import modalSlice from './segments/modal.Slice';
import { payoutAPI } from './apiServices/payoutApi';
import { priceOptionApi } from './apiServices/priceOptionApi';
import { productAPI } from './apiServices/productApi';
import { productDetailsApi } from './apiServices/productDetailsApiServices';
import { ratingAPI } from './apiServices/ratingApi';
import { referralAPI } from './apiServices/referralApi';
import { refundPolicyApi } from './apiServices/vendorApiServices/assetRefundPoilcy';
import { serviceLocationApi } from './apiServices/serviceLocationApi';
import { setupListeners } from '@reduxjs/toolkit/dist/query';
import { slotOptionApi } from './apiServices/slotsApi';
import storage from './storage/redux-persist-storage';
import { supportAPI } from './apiServices/supportApi';
import { tagsApi } from './apiServices/tagsApi';
import { trainingAPI } from './apiServices/trainingApi';
import { transactionManagementApi } from './apiServices/adminApiServices/transactionsManagement';
import { userAddressAPI } from './apiServices/userAddressApi';
import { userApi } from './apiServices/userApi';
import { vendorCompanies } from './apiServices/vendorApiServices/vendorCompanies';
import { vendorRegistrationStepsApi } from './apiServices/adminApiServices/vendorOnboarding';
import { waitlistAPI } from './apiServices/waitlistApi';
import { wishlistAPI } from './apiServices/wishlistApi';
import { HeroSectionManagementApi } from './apiServices/adminApiServices/heroSectionManagement';
import { VendorInventoryAPI } from './apiServices/vendorInventoryApi';
import { productExperienceAPI } from './apiServices/productExperienceApi';
import { mentorApi } from './apiServices/mentorApi';
import { driveExperienceApi } from './apiServices/driveExperienceApi';
import { digiLockerApi } from './apiServices/digiLockerApi';


const rootReducer = combineReducers({
  loggedInUser,
  loadingSlice,
  VendorSlice,
  BusinessIndustrySlice,
  modalSlice,
  bookingSlice,
  locationSlice,
  [userApi.reducerPath]: userApi.reducer,
  [CertificateApi.reducerPath]: CertificateApi.reducer,
  [dashboardAPI.reducerPath]: dashboardAPI.reducer,
  [tagsApi.reducerPath]: tagsApi.reducer,
  [assetSearchAPI.reducerPath]: assetSearchAPI.reducer,
  [authApi.reducerPath]: authApi.reducer,
  [categoryAPI.reducerPath]: categoryAPI.reducer,
  [supportAPI.reducerPath]: supportAPI.reducer,
  [transactionManagementApi.reducerPath]: transactionManagementApi.reducer,
  [productAPI.reducerPath]: productAPI.reducer,
  [companyContactsApi.reducerPath]: companyContactsApi.reducer,
  [waitlistAPI.reducerPath]: waitlistAPI.reducer,
  [ConciergeManagementApi.reducerPath]: ConciergeManagementApi.reducer,
  [VendorManagementApi.reducerPath]: VendorManagementApi.reducer,
  [HeroSectionManagementApi.reducerPath]: HeroSectionManagementApi.reducer,
  [UsersManagementApi.reducerPath]: UsersManagementApi.reducer,
  [assetActionsManagemntApi.reducerPath]: assetActionsManagemntApi.reducer,
  [vendorRegistrationStepsApi.reducerPath]: vendorRegistrationStepsApi.reducer,
  [experienceAPI.reducerPath]: experienceAPI.reducer,
  [VendorAPI.reducerPath]: VendorAPI.reducer,
  [VendorInventoryAPI.reducerPath]: VendorInventoryAPI.reducer,
  [productExperienceAPI.reducerPath]: productExperienceAPI.reducer,
  [productDetailsApi.reducerPath]: productDetailsApi.reducer,
  [wishlistAPI.reducerPath]: wishlistAPI.reducer,
  [companyAddressApi.reducerPath]: companyAddressApi.reducer,
  [trainingAPI.reducerPath]: trainingAPI.reducer,
  [vendorCompanies.reducerPath]: vendorCompanies.reducer,
  [refundPolicyApi.reducerPath]: refundPolicyApi.reducer,
  [assetManagementVendor.reducerPath]: assetManagementVendor.reducer,
  [faqApi.reducerPath]: faqApi.reducer,
  [kycManagementApi.reducerPath]: kycManagementApi.reducer,
  [ratingAPI.reducerPath]: ratingAPI.reducer,
  [priceOptionApi.reducerPath]: priceOptionApi.reducer,
  [assetScheduleAPI.reducerPath]: assetScheduleAPI.reducer,
  [referralAPI.reducerPath]: referralAPI.reducer,
  [serviceLocationApi.reducerPath]: serviceLocationApi.reducer,
  [slotOptionApi.reducerPath]: slotOptionApi.reducer,
  [bookingAPI.reducerPath]: bookingAPI.reducer,
  [payoutAPI.reducerPath]: payoutAPI.reducer,
  [userAddressAPI.reducerPath]: userAddressAPI.reducer,
  [mentorApi.reducerPath]: mentorApi.reducer,
  [driveExperienceApi.reducerPath]: driveExperienceApi.reducer,
  [digiLockerApi.reducerPath]: digiLockerApi.reducer,
});

const persistConfig = {
  key: "root",
  timeout: 2000,
  storage,
  blacklist: [
    loadingSlice.name,
    bookingSlice.name,
    locationSlice.name,
    userApi.reducerPath,
    refundPolicyApi.reducerPath,
    authApi.reducerPath,
    categoryAPI.reducerPath,
    waitlistAPI.reducerPath,
    tagsApi.reducerPath,
    supportAPI.reducerPath,
    dashboardAPI.reducerPath,
    companyContactsApi.reducerPath,
    productAPI.reducerPath,
    experienceAPI.reducerPath,
    transactionManagementApi.reducerPath,
    ConciergeManagementApi.reducerPath,
    HeroSectionManagementApi.reducerPath,
    wishlistAPI.reducerPath,
    CertificateApi.reducerPath,
    vendorRegistrationStepsApi.reducerPath,
    VendorManagementApi.reducerPath,
    UsersManagementApi.reducerPath,
    assetActionsManagemntApi.reducerPath,
    productDetailsApi.reducerPath,
    VendorAPI.reducerPath,
    trainingAPI.reducerPath,
    assetManagementVendor.reducerPath,
    faqApi.reducerPath,
    kycManagementApi.reducerPath,
    vendorCompanies.reducerPath,
    ratingAPI.reducerPath,
    companyAddressApi.reducerPath,
    priceOptionApi.reducerPath,
    assetScheduleAPI.reducerPath,
    referralAPI.reducerPath,
    serviceLocationApi.reducerPath,
    assetSearchAPI.reducerPath,
    slotOptionApi.reducerPath,
    bookingAPI.reducerPath,
    payoutAPI.reducerPath,
    userAddressAPI.reducerPath,
  ],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const setupStore = () => {
  return configureStore({
    reducer: persistedReducer,
    devTools: process.env.NODE_ENV !== "production",
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: false,
        immutableCheck: false,
      })
        .concat([authApi.middleware])
        .concat([categoryAPI.middleware])
        .concat([assetActionsManagemntApi.middleware])
        .concat([kycManagementApi.middleware])
        .concat([companyContactsApi.middleware])
        .concat([refundPolicyApi.middleware])
        .concat([waitlistAPI.middleware])
        .concat([dashboardAPI.middleware])
        .concat([tagsApi.middleware])
        .concat([transactionManagementApi.middleware])
        .concat([ConciergeManagementApi.middleware])
        .concat([HeroSectionManagementApi.middleware])
        .concat([CertificateApi.middleware])
        .concat([vendorRegistrationStepsApi.middleware])
        .concat([VendorManagementApi.middleware])
        .concat([productDetailsApi.middleware])
        .concat([UsersManagementApi.middleware])
        .concat([UsersManagementApi.middleware])
        .concat([userApi.middleware])
        .concat([supportAPI.middleware])
        .concat([wishlistAPI.middleware])
        .concat([companyAddressApi.middleware])
        .concat([productAPI.middleware])
        .concat([VendorAPI.middleware])
        .concat([experienceAPI.middleware])
        .concat([trainingAPI.middleware])
        .concat([assetManagementVendor.middleware])
        .concat([faqApi.middleware])
        .concat([vendorCompanies.middleware])
        .concat([ratingAPI.middleware])
        .concat([priceOptionApi.middleware])
        .concat([assetScheduleAPI.middleware])
        .concat([referralAPI.middleware])
        .concat([serviceLocationApi.middleware])
        .concat([assetSearchAPI.middleware])
        .concat([slotOptionApi.middleware])
        .concat([bookingAPI.middleware])
        .concat([payoutAPI.middleware])
        .concat([userAddressAPI.middleware])
        .concat(VendorInventoryAPI.middleware)
        .concat(productExperienceAPI.middleware)
        .concat(mentorApi.middleware)
        .concat(driveExperienceApi.middleware)
        .concat(digiLockerApi.middleware),
  });
};

export const store = setupStore();
setupListeners(store.dispatch);
export const persister = persistStore(store);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
