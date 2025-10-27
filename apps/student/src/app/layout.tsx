
import type React from "react";
import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "@/styles/globals.css";
import { Toaster } from 'sonner'
//import Script from "next/script";



const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Student Portal | MySHS.org",
  description:
    "Check your semester results, class rankings, and subject analytics on the EduRank Student Portal.",
  keywords: [
    "student dashboard",
    "check results",
    "school performance",
    "EduRank",
  ],
  authors: [{ name: "EduRank Team" }],
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} font-sans antialiased`}>
      
          {children}
          <Toaster position="top-center" expand={true} richColors />
          {/* <Toaster position="top-center" reverseOrder={false} /> */}

          {/* Tidio live chat script */}
         {/* <Script
          src="https://code.tidio.co/o93ckmtrvwarfdtztq2dbz0ghzunte8r.js"
          strategy="afterInteractive"
        />  */}
      </body>
    </html>
  );
}
