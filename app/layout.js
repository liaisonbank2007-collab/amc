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
// COMPANY CONFIGURATION
// ==========================================

const siteUrl = "https://amc.liaisonbank.com";

const companyName = "AMC Services Private Limited";

const shortCompanyName = "AMC Services Pvt Ltd";

const ogImage = "/images/amc-og-image.png";

const organizationLogo = "/organization-logo.png";

const seoTitle =
  "AMC Services Private Limited | Annual Maintenance Services in Mumbai";

const seoDescription =
  "AMC Services Private Limited provides annual maintenance contracts, fire safety, electrical audits, PNG maintenance, pest control and water tank cleaning in Mumbai and Navi Mumbai.";

const googleBusinessUrl =
  process.env.GOOGLE_BUSINESS_PROFILE_URL?.trim() || "";

const businessPhone =
  process.env.AMC_BUSINESS_PHONE?.trim() || "";

const businessEmail =
  process.env.AMC_BUSINESS_EMAIL?.trim() || "";

// ==========================================
// GLOBAL SEO METADATA
// ==========================================

export const metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: seoTitle,
    template: `%s | ${companyName}`,
  },

  description: seoDescription,

  applicationName: companyName,

  authors: [
    {
      name: companyName,
      url: siteUrl,
    },
  ],

  creator: companyName,

  publisher: companyName,

  category: "Property Maintenance Services",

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
  // OPEN GRAPH
  // ========================================

  openGraph: {
    type: "website",

    locale: "en_IN",

    siteName: companyName,

    title: seoTitle,

    description: seoDescription,

    images: [
      {
        url: `${siteUrl}${ogImage}`,
        width: 1200,
        height: 630,
        alt: `${companyName} - Annual Maintenance Contract Services`,
        type: "image/png",
      },
    ],
  },

  // ========================================
  // TWITTER / X
  // ========================================

  twitter: {
    card: "summary_large_image",

    title: seoTitle,

    description: seoDescription,

    images: [`${siteUrl}${ogImage}`],
  },

  // ========================================
  // FAVICONS
  // ========================================

  icons: {
    icon: [
      {
        url: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },

      ...[16, 32, 48, 64, 96, 128, 192, 256, 512].map(
        (size) => ({
          url: `/favicon-${size}x${size}.png`,
          sizes: `${size}x${size}`,
          type: "image/png",
        })
      ),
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
// COMPANY STRUCTURED DATA
// ==========================================

const organizationSchema = {
  "@type": "LocalBusiness",

  "@id": `${siteUrl}/#organization`,

  name: companyName,

  legalName: companyName,

  alternateName: shortCompanyName,

  url: `${siteUrl}/`,

  description: seoDescription,

  logo: {
    "@type": "ImageObject",

    "@id": `${siteUrl}/#logo`,

    url: `${siteUrl}${organizationLogo}`,

    contentUrl: `${siteUrl}${organizationLogo}`,

    width: 512,

    height: 512,

    caption: `${companyName} Official Logo`,
  },

  image: `${siteUrl}${ogImage}`,

  ...(businessPhone
    ? { telephone: businessPhone }
    : {}),

  ...(businessEmail
    ? { email: businessEmail }
    : {}),

  // ========================================
  // REGISTERED BUSINESS ADDRESS
  // ========================================

  address: {
    "@type": "PostalAddress",

    streetAddress:
      "New Apollo Society, Plot 466, 14th Road, Beside Blue Tokai Cafe, CHSL, Khar West",

    addressLocality: "Mumbai",

    addressRegion: "Maharashtra",

    postalCode: "400052",

    addressCountry: "IN",
  },

  // ========================================
  // SERVICE AREAS
  // ========================================

  areaServed: [
    {
      "@type": "City",
      name: "Mumbai",
    },
    {
      "@type": "City",
      name: "Navi Mumbai",
    },
  ],

  // ========================================
  // GOOGLE BUSINESS PROFILE CONNECTION
  // ========================================

  ...(googleBusinessUrl
    ? {
        hasMap: googleBusinessUrl,

        sameAs: [googleBusinessUrl],
      }
    : {}),

  // ========================================
  // SERVICES CATALOGUE
  // ========================================

  hasOfferCatalog: {
    "@type": "OfferCatalog",

    name: "Annual Maintenance Contract Services",

    itemListElement: [
      "Fire Safety and Maintenance",
      "Electrical Audit and Maintenance",
      "PNG Pipeline Maintenance",
      "Pest Control Services",
      "Water Tank Cleaning Services",
      "License Renewal Services",
    ].map((serviceName) => ({
      "@type": "Offer",

      itemOffered: {
        "@type": "Service",

        name: serviceName,

        provider: {
          "@id": `${siteUrl}/#organization`,
        },
      },
    })),
  },
};

// ==========================================
// WEBSITE STRUCTURED DATA
// ==========================================

const websiteSchema = {
  "@type": "WebSite",

  "@id": `${siteUrl}/#website`,

  name: companyName,

  alternateName: [
    shortCompanyName,
    "amc.liaisonbank.com",
  ],

  url: `${siteUrl}/`,

  description: seoDescription,

  publisher: {
    "@id": `${siteUrl}/#organization`,
  },

  inLanguage: "en-IN",
};

// ==========================================
// COMBINED STRUCTURED DATA
// ==========================================

const structuredData = {
  "@context": "https://schema.org",

  "@graph": [
    organizationSchema,
    websiteSchema,
  ],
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

        {/* GLOBAL SEO STRUCTURED DATA */}

        <script
          id="amc-company-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              structuredData
            ).replace(/</g, "\\u003c"),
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