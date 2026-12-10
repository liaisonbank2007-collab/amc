// app/layout.jsx
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Navbar/Navbar";
import FirstVisitEnquiryModal from "@/components/FirstVisitEnquiryModal.jsx";
import { ToastProvider } from "@/components/providers/ToastProvider"; // ← ADD
import WhatsAppEnquiry from "@/components/WhatsAppEnquiry";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Liaison Bank AMC Services",
  description:
    "Comprehensive maintenance solutions tailored to your facility, equipment and operational requirements.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ToastProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FirstVisitEnquiryModal />
          <WhatsAppEnquiry variant="floating" />

        </ToastProvider>
      </body>
    </html>
  );
}