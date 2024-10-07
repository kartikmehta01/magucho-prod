'use client';

import Footer from '../components/Footer';
import Header from '../components/Header';
import LoadingSpinner from '../components/LoadingSpinner';
import NavBar from '../components/NavBar/NavBar';
// import { AppProgressBar as ProgressBar } from 'next-nprogress-bar';
import { ToastContainer } from 'react-toastify';
import { useAppSelector } from '../hooks/storeHook';

export default function MainPageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { globalLoader } = useAppSelector((state) => state.loadingSlice);

  return (
    <main className="main">
      <ToastContainer />
      <Header />
      <NavBar />
      {/* <ProgressBar height="4px" color="#fff" options={{ showSpinner: false }} /> */}
      {globalLoader && <LoadingSpinner extraClass="full-page-spinner" />}
      {children}
      <Footer />
    </main>
  );
}
