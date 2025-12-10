import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FacebookPixel from "./components/FacebookPixel";
import GoogleAdsPixel from "./components/GoogleAdsPixel";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins" });

export const metadata: Metadata = {
  title: { default: "Mercease | Wholesale Electronics Germany", template: "%s | Mercease" },
  description: "German wholesale electronics distributor. Premium gadgets, reliable service, competitive prices for European retailers.",
  keywords: ["wholesale electronics germany", "tech distributor", "german wholesale", "electronics supplier"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-sans antialiased`}>
        <FacebookPixel />
        <GoogleAdsPixel />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
