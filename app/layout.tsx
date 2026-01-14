import type { Metadata } from "next";
import { Poppins, Montserrat } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "ITM Skills University - Harvest Festival Showcase",
  description: "Celebrating the diverse harvest festivals of India (Makar Sankranti, Lohri, Pongal, Bihu).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${montserrat.variable} antialiased bg-white text-[#171717] font-sans flex flex-col min-h-screen`}
      >
        <Navbar />
        <main className="flex-grow pt-20 relative">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
