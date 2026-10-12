import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.pharmc.ae"),
  title: "Pharm C | 24 Hour Pharmacy & Online Pharmacy in Dubai, UAE",
  description: "Pharm C is your neighbourhood pharmacy in Dubai, Sharjah & Ajman. 24/7 service, free express home delivery & insurance accepted. Call 800 722 335.",
  icons: {
    icon: "/logo/Pharmc-favicon.png",
  },
};

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/animations/PageTransition";
import { Toaster } from "sonner";
import StickyBranchButton from "@/components/home/StickyBranchButton";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-satoshi bg-bg-base">
        <Toaster position="top-right" richColors />
        <Navbar />
        <main className="overflow-x-hidden">
          <PageTransition>
            <StickyBranchButton />
            {children}
          </PageTransition>
        </main>
        <Footer />
        <Script 
          src="https://www.googletagmanager.com/gtag/js?id=G-CVBD993PL7"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-CVBD993PL7');
          `}
        </Script>
      </body>
    </html>
  );
}
