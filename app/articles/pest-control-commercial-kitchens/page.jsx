
import PestControlCommercialKitchensArticle from "./PestControlCommercialKitchensArticle";

// ==========================================
// WEBSITE CONFIGURATION
// ==========================================

const siteUrl = "https://amc.liaisonbank.com";

const siteName = "Liaison Bank AMC";

const pageUrl =
  `${siteUrl}/articles/pest-control-commercial-kitchens`;

const articleImage =
  `${siteUrl}/images/pest-control-for-commercial-kitchens1.jpg`;

const organizationLogo =
  `${siteUrl}/organization-logo.png`;

// ==========================================
// SEO CONFIGURATION
// ==========================================

const seoTitle =
  "Pest Control for Commercial Kitchens | Liaison Bank";

const seoDescription =
  "Explore pest control AMC for commercial kitchens, restaurants, hotels and food businesses in Mumbai and Navi Mumbai. Learn preventive pest management.";

const articleHeadline =
  "Pest Control for Commercial Kitchens";

const articleSubtitle =
  "Why Regular AMC Is Essential for Food Businesses";

const imageAlt =
  "Professional pest control maintenance in a commercial restaurant kitchen";

// ==========================================
// TARGET KEYWORDS
// ==========================================

const keywords = [
  "Pest Control for Commercial Kitchens",
  "Commercial Kitchen Pest Control",
  "Commercial Pest Control Services",
  "Pest Control AMC",
  "Pest Control AMC Services",
  "Annual Pest Control Maintenance",
  "Pest Control Annual Maintenance Contract",
  "Commercial Pest Management",
  "Preventive Pest Control",
  "Restaurant Pest Control",
  "Restaurant Pest Control Services",
  "Hotel Pest Control Services",
  "Commercial Kitchen Hygiene",
  "Food Industry Pest Control",
  "Food Safety Pest Management",
  "Food Processing Pest Control",
  "Kitchen Pest Management",
  "Commercial Cockroach Control",
  "Restaurant Cockroach Control",
  "Commercial Rodent Control",
  "Restaurant Rodent Control",
  "Commercial Fly Control",
  "Commercial Ant Control",
  "Kitchen Pest Prevention",
  "Pest Control Maintenance Schedule",
  "Commercial Kitchen Pest Control Checklist",
  "Integrated Pest Management",
  "Pest Control for Restaurants",
  "Pest Control for Hotels",
  "Pest Control for Cafes",
  "Pest Control for Bakeries",
  "Pest Control for Catering Companies",
  "Pest Control for Sweet Shops",
  "Pest Control for Food Processing Units",
  "Pest Control for Banquet Halls",
  "Commercial Pest Control Mumbai",
  "Restaurant Pest Control Mumbai",
  "Kitchen Pest Control Mumbai",
  "Pest Control AMC Mumbai",
  "Pest Control Services Navi Mumbai",
  "Commercial Pest Control Navi Mumbai",
  "Restaurant Pest Control Navi Mumbai",
  "Pest Control AMC Maharashtra",
  "Commercial Pest Control India",
  "Pest Control AMC India",
  "Food Industry Maintenance Services",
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
        "@type": "Organization",

        "@id": `${siteUrl}/#organization`,

        name: "Liaison Bank",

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
