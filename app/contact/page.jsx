
import ContactPage from "@/components/ContactPage/ContactPage";

// ==========================================
// WEBSITE CONFIGURATION
// ==========================================

const siteUrl = "https://amc.liaisonbank.com";

const siteName = "Liaison Bank AMC";

const pageUrl = `${siteUrl}/contact`;

const ogImage = `${siteUrl}/images/amc-og-image.png`;

const organizationLogo = `${siteUrl}/organization-logo.png`;

// ==========================================
// SEO CONFIGURATION
// ==========================================

const seoTitle =
  "Contact Liaison Bank AMC | Maintenance Services Mumbai";

const seoDescription =
  "Contact Liaison Bank AMC for fire safety, electrical audits, pest control, water tank cleaning, PNG and facility maintenance services in Mumbai and Navi Mumbai.";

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
// SEO KEYWORDS
// ==========================================

const keywords = [
  "Contact Liaison Bank AMC",
  "Liaison Bank AMC Contact Number",
  "Liaison Bank AMC Mumbai",
  "Liaison Bank AMC Office Address",
  "Liaison Bank AMC Email",
  "AMC Services Contact",
  "AMC Company Contact Mumbai",
  "AMC Service Enquiry",
  "Annual Maintenance Contract Enquiry",
  "Annual Maintenance Contract Quotation",
  "Request AMC Quotation",
  "AMC Consultation Mumbai",
  "AMC Service Provider Mumbai",
  "AMC Company Mumbai",
  "AMC Company Navi Mumbai",
  "Annual Maintenance Contract Mumbai",
  "Annual Maintenance Contract Navi Mumbai",
  "Business Maintenance Services Mumbai",
  "Commercial Maintenance Services Mumbai",
  "Industrial Maintenance Services Mumbai",
  "Residential Maintenance Services Mumbai",
  "Facility Maintenance Services Mumbai",
  "Facility Maintenance Company Navi Mumbai",
  "Preventive Maintenance Services",
  "Integrated AMC Services",
  "Property Maintenance Services",
  "Building Maintenance Services",
  "Fire Safety AMC Enquiry",
  "Fire Extinguisher Refilling Enquiry",
  "Fire Safety Maintenance Mumbai",
  "Fire Audit Services Mumbai",
  "Electrical Audit Services Mumbai",
  "Electrical Safety Audit Enquiry",
  "Electrical Maintenance Services",
  "Pest Control AMC Enquiry",
  "Commercial Pest Control Services",
  "Water Tank Cleaning Enquiry",
  "Water Tank Cleaning Mumbai",
  "PNG Infrastructure Maintenance",
  "PNG Services Enquiry",
  "License Renewal Assistance",
  "Restaurant AMC Services",
  "Hotel AMC Services",
  "Hospital AMC Services",
  "Commercial Kitchen AMC",
  "Office Maintenance Services",
  "Housing Society AMC Services",
  "Industrial AMC Services",
  "AMC Services Khar West",
  "AMC Services Bandra",
  "AMC Services Mumbai",
  "AMC Services Navi Mumbai",
  "AMC Services Maharashtra",
  "AMC Services India",
  "Facility Maintenance Services India",
  "Annual Maintenance Contract India",
  "Liaison Bank AMC",
];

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

  keywords,

  applicationName: siteName,

  authors: [
    {
      name: "Liaison Bank",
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

        alt: "Contact Liaison Bank AMC for annual maintenance contracts and facility maintenance services",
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

        alt: "Liaison Bank AMC business maintenance and customer enquiry desk",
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

      caption:
        "Liaison Bank AMC annual maintenance contracts and facility maintenance services",

      inLanguage: "en-IN",
    },

    // ======================================
    // ORGANIZATION CONTACT INFORMATION
    // ======================================

    {
      "@type": "Organization",

      "@id": `${siteUrl}/#organization`,

      name: siteName,

      url: siteUrl,

      logo: {
        "@type": "ImageObject",

        "@id": `${siteUrl}/#logo`,

        url: organizationLogo,
      },

      telephone: businessPhone,

      email: businessEmail,

      address: businessAddress,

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
        {
          "@type": "State",
          name: "Maharashtra",
        },
        {
          "@type": "Country",
          name: "India",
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

      name: "Liaison Bank AMC - Mumbai Head Office",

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

          item: siteUrl,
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
