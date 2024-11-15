import ModalGroup from "@/features/viewModal/components/ModalGroup";
import Modals from "@/Modals/index";
import { Metadata } from "next";
import Script from "next/script";
import { StoreProvider } from "provider/StoreProvider";
import { Oxanium, Poppins } from "next/font/google";

import "assets/style/font.scss";
import "bootstrap/dist/css/bootstrap.min.css";
import "react-multi-carousel/lib/styles.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "react-toastify/dist/ReactToastify.css";

export const metadata: Metadata = {
  title: "Mahindra Explorer",
  description: "Mahindra Explorer",
};

const oxanium = Oxanium({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oxanium",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export default function MahindraLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${oxanium.variable} ${poppins.variable} no-scrollbar`}>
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
          {/* <Modals>
            <ModalGroup />
          </Modals> */}
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
