
import "./globals.css";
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
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} antialiased`}>
        <Navbar />
        <main className="pt-[82px]">
          {children}
        </main>
      </body>
    </html>
  );
}
