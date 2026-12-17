import PestControlCommercialKitchensArticle from "./PestControlCommercialKitchensArticle";

// ==========================================
// WEBSITE CONFIGURATION
// ==========================================

const siteUrl = "https://amc.liaisonbank.com";

const siteName = "AMC Services Private Limited";

const pageUrl =
  `${siteUrl}/articles/pest-control-commercial-kitchens`;

const articleImage =
  `${siteUrl}/images/pest-control-for-commercial-kitchens1.jpg`;

// ==========================================
// SEO CONFIGURATION
// ==========================================

const seoTitle =
  "Pest Control for Commercial Kitchens | AMC Services Private Limited";

const seoDescription =
  "Explore pest control AMC for commercial kitchens, restaurants, hotels and food businesses in Mumbai and Navi Mumbai. Learn preventive pest management.";

const articleHeadline =
  "Pest Control for Commercial Kitchens";

const articleSubtitle =
  "Why Regular AMC Is Essential for Food Businesses";

const imageAlt =
  "Professional pest control maintenance in a commercial restaurant kitchen";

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

  category: "Pest Control and Commercial Maintenance",

  // ==========================================
  // CANONICAL URL
  // ==========================================

  alternates: {
    canonical: pageUrl,
  },

  // ==========================================
  // SEARCH ENGINE INDEXING
  // ==========================================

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

  // ==========================================
  // OPEN GRAPH METADATA
  // ==========================================

  openGraph: {
    title: seoTitle,

    description: seoDescription,

    url: pageUrl,

    siteName,

    locale: "en_IN",

    type: "article",

    section: "Pest Control and Food Safety",

    tags: [
      "Commercial Kitchen Pest Control",
      "Pest Control AMC",
      "Restaurant Pest Control",
      "Hotel Pest Control",
      "Food Safety",
      "Kitchen Hygiene",
      "Cockroach Control",
      "Rodent Control",
      "Preventive Pest Management",
      "Annual Maintenance Contract",
      "Commercial Maintenance",
      "Facility Management",
    ],

    images: [
      {
        url: articleImage,
        type: "image/jpeg",
        alt: imageAlt,
      },
    ],
  },

  // ==========================================
  // TWITTER / X METADATA
  // ==========================================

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
    // ========================================
    // WEBPAGE SCHEMA
    // ========================================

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

    // ========================================
    // PRIMARY IMAGE SCHEMA
    // ========================================

    {
      "@type": "ImageObject",

      "@id": `${pageUrl}#primaryimage`,

      url: articleImage,

      contentUrl: articleImage,
      encodingFormat: "image/jpeg",

      caption: imageAlt,

      inLanguage: "en-IN",
    },

    // ========================================
    // ARTICLE SCHEMA
    // ========================================

    {
      "@type": "Article",

      "@id": `${pageUrl}#article`,

      url: pageUrl,

      headline: articleHeadline,

      alternativeHeadline: articleSubtitle,

      description: seoDescription,

      image: [
        {
          "@id": `${pageUrl}#primaryimage`,
        },
        `${siteUrl}/images/pest-control-for-commercial-kitchens2.jpg`,
        `${siteUrl}/images/pest-control-for-commercial-kitchens3.jpg`,
      ],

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

      articleSection: "Pest Control and Commercial Maintenance",

      inLanguage: "en-IN",

      isAccessibleForFree: true,

      copyrightHolder: {
        "@id": `${siteUrl}/#organization`,
      },

      keywords: [
        "Commercial Kitchen Pest Control",
        "Pest Control AMC",
        "Restaurant Pest Control",
        "Hotel Pest Control",
        "Commercial Pest Management",
        "Preventive Pest Control",
        "Cockroach Control",
        "Rodent Control",
        "Food Safety",
        "Kitchen Hygiene",
        "Annual Maintenance Contract",
      ],

      about: [
        {
          "@type": "Thing",
          name: "Commercial Kitchen Pest Control",
        },
        {
          "@type": "Thing",
          name: "Preventive Pest Management",
        },
        {
          "@type": "Thing",
          name: "Cockroach Control",
        },
        {
          "@type": "Thing",
          name: "Rodent Control",
        },
        {
          "@type": "Thing",
          name: "Fly Control",
        },
        {
          "@type": "Thing",
          name: "Ant Control",
        },
        {
          "@type": "Thing",
          name: "Commercial Kitchen Hygiene",
        },
        {
          "@type": "Thing",
          name: "Food Safety",
        },
        {
          "@type": "Thing",
          name: "Annual Maintenance Contract",
        },
      ],

      audience: {
        "@type": "Audience",

        audienceType:
          "Restaurant owners, hotel operators, cafe owners, catering companies, food processing businesses, bakery owners, facility managers and commercial kitchen operators",
      },
    },

    // ========================================
    // BREADCRUMB SCHEMA
    // ========================================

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

          name: "Pest Control for Commercial Kitchens",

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
        id="amc-pest-control-article-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      {/* Existing article UI */}

      <PestControlCommercialKitchensArticle />
    </>
  );
}
