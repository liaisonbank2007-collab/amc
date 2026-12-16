import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Navbar/Navbar";
import FirstVisitEnquiryModal from "@/components/FirstVisitEnquiryModal.jsx";
import { ToastProvider } from "@/components/providers/ToastProvider";
import WhatsAppEnquiry from "@/components/WhatsAppEnquiry";

// ==========================================
// FONTS
// ==========================================

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ==========================================
// WEBSITE CONFIGURATION
// ==========================================

const siteUrl = "https://amc.liaisonbank.com";

const siteName = "Liaison Bank AMC";

const ogImage = "/images/amc-og-image.png";

const organizationLogo = "/organization-logo.png";

const seoTitle =
  "Annual Maintenance Contract (AMC) Services | Liaison Bank";

const seoDescription =
  "Liaison Bank provides AMC services in Mumbai and Navi Mumbai, including fire safety, electrical audits, PNG maintenance, pest control and water tank cleaning.";

// ==========================================
// GLOBAL SEO METADATA
// ==========================================

export const metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: seoTitle,
    template: "%s | Liaison Bank",
  },

  description: seoDescription,

  applicationName: siteName,

  authors: [
    {
      name: siteName,
      url: siteUrl,
    },
  ],

  creator: siteName,

  publisher: siteName,

  // ========================================
  // SEARCH ENGINE ROBOTS
  // ========================================

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  // ========================================
  // OPEN GRAPH SEO
  // ========================================

  openGraph: {
    type: "website",

    locale: "en_IN",

    siteName: siteName,

    title: seoTitle,

    description:
      "Comprehensive annual maintenance contract solutions for residential, commercial and industrial facilities. One partner for safety, compliance and preventive maintenance.",

    images: [
      {
        url: `${siteUrl}${ogImage}`,
        width: 1200,
        height: 630,
        alt: "Liaison Bank Annual Maintenance Contract Services",
        type: "image/png",
      },
    ],
  },

  // ========================================
  // TWITTER / X SEO
  // ========================================

  twitter: {
    card: "summary_large_image",

    title: seoTitle,

    description: seoDescription,

    images: [`${siteUrl}${ogImage}`],
  },

  // ========================================
  // FAVICONS AND WEBSITE LOGOS
  // ========================================

  icons: {
    icon: [
      {
        url: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        url: "/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/favicon-48x48.png",
        sizes: "48x48",
        type: "image/png",
      },
      {
        url: "/favicon-64x64.png",
        sizes: "64x64",
        type: "image/png",
      },
      {
        url: "/favicon-96x96.png",
        sizes: "96x96",
        type: "image/png",
      },
      {
        url: "/favicon-128x128.png",
        sizes: "128x128",
        type: "image/png",
      },
      {
        url: "/favicon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/favicon-256x256.png",
        sizes: "256x256",
        type: "image/png",
      },
      {
        url: "/favicon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],

    shortcut: "/favicon.ico",

    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

// ==========================================
// ORGANIZATION STRUCTURED DATA
// ==========================================

const organizationSchema = {
  "@context": "https://schema.org",

  "@type": "Organization",

  "@id": `${siteUrl}/#organization`,

  name: "Liaison Bank AMC",

  alternateName: [
    "Liaison Bank",
    "Liaison Bank AMC Services",
    "Liaison Bank Annual Maintenance Contract Services",
  ],

  url: `${siteUrl}/`,

  logo: {
    "@type": "ImageObject",

    "@id": `${siteUrl}/#logo`,

    url: `${siteUrl}${organizationLogo}`,

    contentUrl: `${siteUrl}${organizationLogo}`,

    width: 512,

    height: 512,

    caption: "Liaison Bank AMC Official Logo",
  },

  image: `${siteUrl}${ogImage}`,

  description:
    "Liaison Bank provides annual maintenance contract services, fire safety compliance, electrical audits, PNG infrastructure maintenance, pest control, water tank cleaning and license renewal solutions for residential, commercial and industrial facilities.",

  address: {
    "@type": "PostalAddress",

    streetAddress:
      "Plot 466, New Apollo CHSL, Beside Blue Tokai Cafe, 14th Road, Khar West",

    addressLocality: "Mumbai",

    addressRegion: "Maharashtra",

    postalCode: "400052",

    addressCountry: "IN",
  },
};

// ==========================================
// WEBSITE STRUCTURED DATA
// ==========================================

const websiteSchema = {
  "@context": "https://schema.org",

  "@type": "WebSite",

  "@id": `${siteUrl}/#website`,

  name: siteName,

  alternateName: [
    "Liaison Bank AMC Services",
    "Liaison Bank Annual Maintenance Services",
  ],

  url: `${siteUrl}/`,

  description: seoDescription,

  publisher: {
    "@id": `${siteUrl}/#organization`,
  },

  inLanguage: "en-IN",
};

// ==========================================
// ROOT LAYOUT
// ==========================================

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-IN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">

        {/* SEO Structured Data */}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              organizationSchema,
              websiteSchema,
            ]).replace(/</g, "\\u003c"),
          }}
        />

        <ToastProvider>

          <Navbar />

          <main className="flex-1">
            {children}
          </main>

          <Footer />

          <FirstVisitEnquiryModal />

          <WhatsAppEnquiry variant="floating" />

        </ToastProvider>

      </body>
    </html>
  );
}