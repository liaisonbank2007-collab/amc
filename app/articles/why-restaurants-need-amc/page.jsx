import WhyRestaurantsNeedAMCArticle from "./WhyRestaurantsNeedAMCArticle";

// ==========================================
// WEBSITE CONFIGURATION
// ==========================================

const siteUrl = "https://amc.liaisonbank.com";

const siteName = "AMC Services Private Limited";

const pageUrl =
  `${siteUrl}/articles/why-restaurants-need-amc`;

const articleImage =
  `${siteUrl}/images/amcImg.png`;

// ==========================================
// SEO CONFIGURATION
// ==========================================

const seoTitle =
  "Why Restaurants Need an AMC | AMC Services Private Limited";

const seoDescription =
  "Discover why restaurants need an AMC for fire safety, electrical audits, pest control, water tank cleaning, PNG maintenance and license renewals.";

const articleHeadline =
  "Why Restaurants Need an Annual Maintenance Contract";

const articleSubtitle =
  "Importance of Regular Maintenance for Restaurants and Food Businesses";

const imageAlt =
  "Commercial restaurant kitchen maintenance and AMC services";

// ==========================================
// PAGE METADATA
// ==========================================

export const metadata = {
  // Prevent duplicate brand from root layout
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
      encodingFormat: "image/png",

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
        "@id": `${siteUrl}/#organization`,
      },

      publisher: {
        "@id": `${siteUrl}/#organization`,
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

          item: `${siteUrl}/`,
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
        id="amc-restaurant-article-structured-data"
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
