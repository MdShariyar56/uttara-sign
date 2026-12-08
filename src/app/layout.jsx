import "./globals.css";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata = {
  title: "Uttara Sign | Professional Signage Solutions",
  description:
    "Professional signage solutions for businesses in Bangladesh. Signs That Build Business.",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} antialiased`}>
        <Suspense fallback={null}>
          <Navbar />
        </Suspense>
        <main className="pt-[82px]">{children}</main>
      </body>
    </html>
  );
}