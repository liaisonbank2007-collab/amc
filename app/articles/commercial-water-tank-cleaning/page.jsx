
// app/articles/commercial-water-tank-cleaning/page.jsx

import WaterTankCleaningArticle from "./WaterTankCleaningArticle";

// ==========================================
// WEBSITE CONFIGURATION
// ==========================================

const siteUrl = "https://amc.liaisonbank.com";

const siteName = "Liaison Bank AMC";

const pageUrl =
  `${siteUrl}/articles/commercial-water-tank-cleaning`;

const seoTitle =
  "Commercial Water Tank Cleaning AMC Guide | Liaison Bank";

const seoDescription =
  "Explore commercial water tank cleaning AMC, disinfection, cleaning schedules and preventive maintenance for businesses in Mumbai and Navi Mumbai.";

const articleImage =
  `${siteUrl}/images/commercial-water-tank-article.jpg`;

const organizationLogo =
  `${siteUrl}/organization-logo.png`;

// ==========================================
// PAGE SEO METADATA
// ==========================================

export const metadata = {
  // Prevent duplicate brand name from root layout
  title: {
    absolute: seoTitle,
  },

  description: seoDescription,

  keywords: [
    "Commercial Water Tank Cleaning",
    "Commercial Water Tank Cleaning AMC",
    "Water Tank Cleaning AMC",
    "Commercial Water Tank Cleaning Services",
    "Water Tank Maintenance Services",
    "Commercial Water Tank Maintenance",
    "Annual Maintenance Contract for Water Tanks",
    "Overhead Water Tank Cleaning",
    "Underground Water Tank Cleaning",
    "Industrial Water Tank Cleaning",
    "Water Tank Cleaning and Disinfection",
    "Water Tank Cleaning Frequency",
    "Water Tank Cleaning Process",
    "Water Tank Cleaning Benefits",
    "Preventive Water Tank Maintenance",
    "Water Hygiene Maintenance",
    "Water Storage Tank Maintenance",
    "Water Tank Cleaning for Commercial Buildings",
    "Water Tank Cleaning for Hotels",
    "Water Tank Cleaning for Restaurants",
    "Water Tank Cleaning for Hospitals",
    "Water Tank Cleaning for Housing Societies",
    "Water Tank Cleaning for Industrial Facilities",
    "Water Tank Cleaning Services Mumbai",
    "Water Tank Cleaning AMC Mumbai",
    "Water Tank Cleaning Navi Mumbai",
    "Commercial Water Tank Cleaning Maharashtra",
    "Water Tank Cleaning AMC India",
    "Commercial Maintenance Services India",
    "Liaison Bank AMC",
  ],

  authors: [
    {
      name: "Liaison Bank",
      url: siteUrl,
    },
  ],

  creator: siteName,

  publisher: siteName,

  category: "Water Tank Cleaning and Maintenance",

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

    siteName: siteName,

    locale: "en_IN",

    type: "article",

    section: "Water Tank Cleaning",

    tags: [
      "Water Tank Cleaning",
      "Annual Maintenance Contract",
      "Commercial Water Tank Cleaning",
      "Water Hygiene",
      "Preventive Maintenance",
      "Facility Management",
      "Commercial Maintenance",
    ],

    images: [
      {
        url: articleImage,
        width: 1200,
        height: 630,
        alt: "Professional commercial water tank cleaning and AMC maintenance services",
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
        url: articleImage,
        alt: "Commercial water tank cleaning and maintenance guide by Liaison Bank",
      },
    ],
  },
};

// ==========================================
// STRUCTURED DATA - JSON-LD
// ==========================================

const jsonLd = {
  "@context": "https://schema.org",

  "@graph": [
    // ======================================
    // WEB PAGE SCHEMA
    // ======================================

    {
      "@type": "WebPage",

      "@id": `${pageUrl}#webpage`,

      url: pageUrl,

      name: seoTitle,

      description: seoDescription,

      inLanguage: "en-IN",

      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },

      publisher: {
        "@id": `${siteUrl}/#organization`,
      },

      primaryImageOfPage: {
        "@id": `${pageUrl}#primaryimage`,
      },

      breadcrumb: {
        "@id": `${pageUrl}#breadcrumb`,
      },

      mainEntity: {
        "@id": `${pageUrl}#article`,
      },
    },

    // ======================================
    // PRIMARY IMAGE SCHEMA
    // ======================================

    {
      "@type": "ImageObject",

      "@id": `${pageUrl}#primaryimage`,

      url: articleImage,

      contentUrl: articleImage,

      caption:
        "Professional commercial water tank cleaning and maintenance services",

      inLanguage: "en-IN",
    },

    // ======================================
    // ARTICLE SCHEMA
    // ======================================

    {
      "@type": "Article",

      "@id": `${pageUrl}#article`,

      url: pageUrl,

      headline:
        "Commercial Water Tank Cleaning in AMC",

      alternativeHeadline:
        "Importance of Regular Commercial Water Tank Cleaning and Maintenance",

      description: seoDescription,

      image: {
        "@id": `${pageUrl}#primaryimage`,
      },

      mainEntityOfPage: {
        "@id": `${pageUrl}#webpage`,
      },

      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },

      author: {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: siteName,
        url: siteUrl,
      },

      publisher: {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: siteName,

        logo: {
          "@type": "ImageObject",
          url: organizationLogo,
        },
      },

      articleSection: "Water Tank Cleaning",

      inLanguage: "en-IN",

      isAccessibleForFree: true,

      copyrightHolder: {
        "@id": `${siteUrl}/#organization`,
      },

      keywords: [
        "Commercial Water Tank Cleaning",
        "Water Tank Cleaning AMC",
        "Annual Maintenance Contract",
        "Water Tank Disinfection",
        "Water Hygiene Maintenance",
        "Preventive Maintenance",
        "Commercial Facility Maintenance",
      ],

      about: [
        {
          "@type": "Thing",
          name: "Commercial Water Tank Cleaning",
        },
        {
          "@type": "Thing",
          name: "Annual Maintenance Contract",
        },
        {
          "@type": "Thing",
          name: "Water Tank Disinfection",
        },
        {
          "@type": "Thing",
          name: "Water Hygiene Management",
        },
        {
          "@type": "Thing",
          name: "Preventive Maintenance",
        },
        {
          "@type": "Thing",
          name: "Commercial Facility Maintenance",
        },
      ],

      audience: {
        "@type": "Audience",
        audienceType:
          "Business owners, facility managers, property managers, hotels, restaurants, hospitals and industrial establishments",
      },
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
          name: "Articles",
          item: `${siteUrl}/articles`,
        },

        {
          "@type": "ListItem",
          position: 3,
          name: "Commercial Water Tank Cleaning",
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
      {/* SEO Structured Data */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      {/* Existing Article UI */}

      <WaterTankCleaningArticle />
    </>
  );
}
