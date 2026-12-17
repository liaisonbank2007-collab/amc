import ContactPage from "@/components/ContactPage/ContactPage";

// ==========================================
// WEBSITE CONFIGURATION
// ==========================================

const siteUrl = "https://amc.liaisonbank.com";

const siteName = "AMC Services Private Limited";

const pageUrl = `${siteUrl}/contact`;

const ogImage = `${siteUrl}/images/amc-og-image.png`;

const imageAlt = "Annual maintenance contract enquiries by AMC Services Private Limited";

// ==========================================
// SEO CONFIGURATION
// ==========================================

const seoTitle =
  "Contact AMC Services Private Limited | AMC Enquiries in Mumbai";

const seoDescription =
  "Contact AMC Services Private Limited for fire safety, electrical audits, pest control, water tank cleaning, PNG and facility maintenance services in Mumbai and Navi Mumbai.";

// ==========================================
// BUSINESS CONTACT INFORMATION
// ==========================================

const businessPhone = "+91-9136066910";

const businessEmail = "ceo.desk@liaisonbank.com";

const businessAddress = {
  "@type": "PostalAddress",

  streetAddress:
    "Plot 466, New Apollo CHSL, Beside Blue Tokai Coffee, 14th Road, Khar West",

  addressLocality: "Mumbai",

  addressRegion: "Maharashtra",

  postalCode: "400052",

  addressCountry: "IN",
};

const googleMapsUrl =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(
    "Plot 466, New Apollo CHSL, Beside Blue Tokai Coffee, 14th Road, Khar West, Mumbai 400052, India"
  );

// ==========================================
// PAGE METADATA
// ==========================================

export const metadata = {
  // Prevent duplicate brand name
  // from the root layout title template

  title: {
    absolute: seoTitle,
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

  category:
    "Annual Maintenance Contracts and Facility Maintenance",

  // ========================================
  // CANONICAL URL
  // ========================================

  alternates: {
    canonical: pageUrl,
  },

  // ========================================
  // SEARCH ENGINE INDEXING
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
  // OPEN GRAPH METADATA
  // ========================================

  openGraph: {
    title: seoTitle,

    description: seoDescription,

    url: pageUrl,

    siteName,

    locale: "en_IN",

    type: "website",

    images: [
      {
        url: ogImage,

        width: 1200,
        height: 630,
        type: "image/png",
        alt: imageAlt,
      },
    ],
  },

  // ========================================
  // TWITTER / X METADATA
  // ========================================

  twitter: {
    card: "summary_large_image",

    title: seoTitle,

    description: seoDescription,

    images: [
      {
        url: ogImage,

        alt: imageAlt,
      },
    ],
  },
};

// ==========================================
// JSON-LD STRUCTURED DATA
// ==========================================

const structuredData = {
  "@context": "https://schema.org",

  "@graph": [
    // ======================================
    // CONTACT PAGE SCHEMA
    // ======================================

    {
      "@type": "ContactPage",

      "@id": `${pageUrl}#webpage`,

      url: pageUrl,

      name: seoTitle,

      description: seoDescription,

      inLanguage: "en-IN",

      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },

      about: {
        "@id": `${siteUrl}/#organization`,
      },

      publisher: {
        "@id": `${siteUrl}/#organization`,
      },

      mainEntity: {
        "@id": `${siteUrl}/#organization`,
      },

      primaryImageOfPage: {
        "@id": `${pageUrl}#primaryimage`,
      },

      breadcrumb: {
        "@id": `${pageUrl}#breadcrumb`,
      },
    },

    // ======================================
    // PRIMARY IMAGE SCHEMA
    // ======================================

    {
      "@type": "ImageObject",

      "@id": `${pageUrl}#primaryimage`,

      url: ogImage,

      contentUrl: ogImage,

      width: 1200,
      height: 630,
      encodingFormat: "image/png",
      caption: imageAlt,

      inLanguage: "en-IN",
    },

    // ======================================
    // ORGANIZATION CONTACT INFORMATION
    // ======================================

    {
      "@id": `${siteUrl}/#organization`,

      contactPoint: [
        {
          "@id": `${siteUrl}/#customer-support`,
        },
        {
          "@id": `${siteUrl}/#careers-contact`,
        },
      ],

      location: {
        "@id": `${siteUrl}/#mumbai-office`,
      },
    },

    // ======================================
    // CUSTOMER SUPPORT CONTACT POINT
    // ======================================

    {
      "@type": "ContactPoint",

      "@id": `${siteUrl}/#customer-support`,

      contactType: "customer service",

      telephone: businessPhone,

      email: businessEmail,

      url: pageUrl,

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

      hoursAvailable: {
        "@type": "OpeningHoursSpecification",

        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],

        opens: "09:00",

        closes: "18:00",
      },
    },

    // ======================================
    // CAREERS CONTACT POINT
    // ======================================

    {
      "@type": "ContactPoint",

      "@id": `${siteUrl}/#careers-contact`,

      contactType: "human resources",

      email: "careers@liaisonbank.com",
    },

    // ======================================
    // MUMBAI OFFICE LOCATION
    // ======================================

    {
      "@type": "Place",

      "@id": `${siteUrl}/#mumbai-office`,

      name: "AMC Services Private Limited - Mumbai Head Office",

      address: businessAddress,

      telephone: businessPhone,

      hasMap: googleMapsUrl,

      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",

          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],

          opens: "08:00",

          closes: "17:00",
        },
      ],
    },

    // ======================================
    // BREADCRUMB SCHEMA
    // ======================================

    {
      "@type": "BreadcrumbList",

      "@id": `${pageUrl}#breadcrumb`,

      itemListElement: [
        {
          "@type": "ListItem",

          position: 1,

          name: "Home",

          item: `${siteUrl}/`,
        },

        {
          "@type": "ListItem",

          position: 2,

          name: "Contact Us",

          item: pageUrl,
        },
      ],
    },
  ],
};

// ==========================================
// PAGE COMPONENT
// ==========================================

export default function Page() {
  return (
    <>
      {/* Server-rendered SEO structured data */}

      <script
        id="amc-contact-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      {/* Existing contact page UI */}

      <ContactPage />
    </>
  );
}
