import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pharm C | Your Neighborhood Health Partner",
  description: "Committed to your well-being with authentic medicines and personalized guidance.",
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
      </body>
    </html>
  );
}
