import 'assets/style/font.scss';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-multi-carousel/lib/styles.css';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import 'react-toastify/dist/ReactToastify.css';


import MainPageLayout from '@/Layouts/MainPageLayout';
import ModalGroup from '@/features/viewModal/components/ModalGroup';
import Modals from '@/Modals/index';
import Script from 'next/script';
import { StoreProvider } from '@/provider';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Script
          strategy="lazyOnload"
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
        />
        <Script
          id="razorpay-checkout-js"
          src="https://checkout.razorpay.com/v1/checkout.js"
        />
        <Script strategy="lazyOnload" id="google-analytics">
          {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
 
          gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
        `}
        </Script>
        <StoreProvider>
          <Modals>
            <ModalGroup />
          </Modals>
          <MainPageLayout>{children}</MainPageLayout>
        </StoreProvider>
      </body>
    </html>
  );
}
