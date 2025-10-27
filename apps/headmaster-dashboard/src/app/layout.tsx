
import type React from "react";
import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "@/styles/globals.css";
//import { Toaster } from "react-hot-toast";
import { Toaster as Exatoast } from 'sonner'
//import Script from "next/script";



const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Headmaster Dashboard | EduRank",
  description:
    "Oversee your school’s classes, teachers, students, and semester results with EduRank.",
  keywords: [
    "headmaster dashboard",
    "school management",
    "result approval",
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
          <Exatoast position="top-center" expand={true} richColors />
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
