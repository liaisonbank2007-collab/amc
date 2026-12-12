
import WhyRestaurantsNeedAMCArticle from "./WhyRestaurantsNeedAMCArticle";

// ==========================================
// WEBSITE CONFIGURATION
// ==========================================

const siteUrl = "https://amc.liaisonbank.com";

const siteName = "Liaison Bank AMC";

const pageUrl =
  `${siteUrl}/articles/why-restaurants-need-amc`;

const articleImage =
  `${siteUrl}/images/amcImg.png`;

const organizationLogo =
  `${siteUrl}/organization-logo.png`;

// ==========================================
// SEO CONFIGURATION
// ==========================================

const seoTitle =
  "Why Restaurants Need an AMC | Liaison Bank";

const seoDescription =
  "Discover why restaurants need an AMC for fire safety, electrical audits, pest control, water tank cleaning, PNG maintenance and license renewals.";

const articleHeadline =
  "Why Restaurants Need an Annual Maintenance Contract";

const articleSubtitle =
  "Importance of Regular Maintenance for Restaurants and Food Businesses";

const imageAlt =
  "Commercial restaurant kitchen maintenance and AMC services";

// ==========================================
// TARGET KEYWORDS
// ==========================================

const keywords = [
  "Restaurant AMC",
  "AMC for Restaurants",
  "Annual Maintenance Contract for Restaurants",
  "Restaurant Annual Maintenance Contract",
  "Why Restaurants Need AMC",
  "Restaurant AMC Services",
  "Restaurant Maintenance Services",
  "Commercial Restaurant Maintenance",
  "Commercial Kitchen AMC",
  "Commercial Kitchen Maintenance",
  "Restaurant Preventive Maintenance",
  "Restaurant Facility Management",
  "Restaurant Maintenance Checklist",
  "Restaurant Maintenance Schedule",
  "Restaurant Safety Maintenance",
  "Restaurant Infrastructure Maintenance",
  "Restaurant Fire Safety AMC",
  "Fire Extinguisher Maintenance for Restaurants",
  "Restaurant Electrical Audit",
  "Electrical Maintenance for Restaurants",
  "Restaurant Pest Control AMC",
  "Commercial Kitchen Pest Control",
  "Restaurant Water Tank Cleaning",
  "Restaurant License Renewal Services",
  "Restaurant PNG Maintenance",
  "PNG Infrastructure Maintenance",
  "Food and Beverage AMC Services",
  "Food Industry Maintenance Services",
  "Hospitality AMC Services",
  "Cloud Kitchen AMC",
  "Cloud Kitchen Maintenance Services",
  "Cafe Maintenance Services",
  "Cafe AMC Services",
  "Bakery AMC Services",
  "Quick Service Restaurant AMC",
  "QSR Maintenance Services",
  "Fine Dining Restaurant Maintenance",
  "Food Court AMC Services",
  "Restaurant Chain AMC",
  "Multi Outlet Restaurant Maintenance",
  "Restaurant AMC Mumbai",
  "Restaurant Maintenance Services Mumbai",
  "Commercial Kitchen AMC Mumbai",
  "Restaurant Pest Control Mumbai",
  "Restaurant Fire Safety Mumbai",
  "Restaurant AMC Navi Mumbai",
  "Restaurant Maintenance Navi Mumbai",
  "Cloud Kitchen AMC Mumbai",
  "Restaurant AMC Maharashtra",
  "Restaurant AMC India",
  "Restaurant Maintenance Services India",
  "Commercial Maintenance Services India",
  "Annual Maintenance Contract India",
  "Liaison Bank AMC",
];

// ==========================================
// PAGE METADATA
// ==========================================

export const metadata = {
  // Prevent duplicate brand from root layout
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

  category: "Restaurant and Commercial Maintenance",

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

    type: "article",

    section: "Restaurant Annual Maintenance Contracts",

    tags: [
      "Restaurant AMC",
      "Annual Maintenance Contract",
      "Restaurant Maintenance",
      "Commercial Kitchen Maintenance",
      "Restaurant Fire Safety",
      "Electrical Audit",
      "Commercial Kitchen Pest Control",
      "Water Tank Cleaning",
      "License Renewal",
      "PNG Infrastructure Maintenance",
      "Cloud Kitchen Maintenance",
      "Food and Beverage Industry",
      "Preventive Maintenance",
      "Facility Management",
    ],

    images: [
      {
        url: articleImage,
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
        url: articleImage,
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
    // WEBPAGE SCHEMA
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
    // IMAGEOBJECT SCHEMA
    // ======================================

    {
      "@type": "ImageObject",

      "@id": `${pageUrl}#primaryimage`,

      url: articleImage,

      contentUrl: articleImage,

      caption: imageAlt,

      inLanguage: "en-IN",
    },

    // ======================================
    // ARTICLE SCHEMA
    // ======================================

    {
      "@type": "Article",

      "@id": `${pageUrl}#article`,

      url: pageUrl,

      headline: articleHeadline,

      alternativeHeadline: articleSubtitle,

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

        url: siteUrl,

        logo: {
          "@type": "ImageObject",

          "@id": `${siteUrl}/#logo`,

          url: organizationLogo,
        },
      },

      copyrightHolder: {
        "@id": `${siteUrl}/#organization`,
      },

      articleSection:
        "Restaurant Annual Maintenance Contracts",

      inLanguage: "en-IN",

      isAccessibleForFree: true,

      keywords: [
        "Restaurant AMC",
        "Annual Maintenance Contract for Restaurants",
        "Commercial Kitchen Maintenance",
        "Restaurant Preventive Maintenance",
        "Restaurant Fire Safety",
        "Electrical Audit",
        "Commercial Kitchen Pest Control",
        "Water Tank Cleaning",
        "License Renewal Assistance",
        "PNG Infrastructure Maintenance",
        "Cloud Kitchen AMC",
        "Restaurant Facility Management",
      ],

      about: [
        {
          "@type": "Thing",
          name: "Restaurant Annual Maintenance Contract",
        },
        {
          "@type": "Thing",
          name: "Commercial Kitchen Maintenance",
        },
        {
          "@type": "Thing",
          name: "Restaurant Fire Safety",
        },
        {
          "@type": "Thing",
          name: "Electrical Safety Audit",
        },
        {
          "@type": "Thing",
          name: "Commercial Kitchen Pest Control",
        },
        {
          "@type": "Thing",
          name: "Commercial Water Tank Cleaning",
        },
        {
          "@type": "Thing",
          name: "Restaurant License Renewal",
        },
        {
          "@type": "Thing",
          name: "PNG Infrastructure Maintenance",
        },
        {
          "@type": "Thing",
          name: "Preventive Maintenance",
        },
        {
          "@type": "Thing",
          name: "Restaurant Facility Management",
        },
        {
          "@type": "Thing",
          name: "Food and Beverage Industry",
        },
      ],

      audience: {
        "@type": "Audience",

        audienceType:
          "Restaurant owners, restaurant managers, cafe owners, cloud kitchen operators, bakery owners, quick service restaurant operators, food court managers, restaurant chains and facility managers",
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

          name: "Why Restaurants Need AMC",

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

      {/* Existing article UI */}

      <WhyRestaurantsNeedAMCArticle />
    </>
  );
}
