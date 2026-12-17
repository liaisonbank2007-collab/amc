// app/articles/fire-extinguisher-maintenance-amc/page.jsx

import FireExtinguisherMaintenanceArticle from "./FireExtinguisherMaintenanceArticle";

// ==========================================
// WEBSITE CONFIGURATION
// ==========================================

const siteUrl = "https://amc.liaisonbank.com";

const siteName = "AMC Services Private Limited";

const pageUrl =
  `${siteUrl}/articles/fire-extinguisher-maintenance-amc`;

const seoTitle =
  "Fire Extinguisher Maintenance AMC Guide | AMC Services Private Limited";

const seoDescription =
  "Learn about fire extinguisher maintenance AMC, regular inspections, refilling and fire safety servicing for businesses in Mumbai and Navi Mumbai.";

const articleImage =
  `${siteUrl}/images/FireExtinguisher-article.jpg`;

// ==========================================
// PAGE SEO METADATA
// ==========================================

export const metadata = {
  // Prevent duplicate brand name from root layout
  title: {
    absolute: seoTitle,
  },

  description: seoDescription,

  authors: [
    {
      name: siteName,
      url: siteUrl,
    },
  ],

  creator: siteName,

  publisher: siteName,

  category: "Fire Safety and Equipment Maintenance",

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

    section: "Fire Safety Maintenance",

    tags: [
      "Fire Extinguisher Maintenance",
      "Fire Extinguisher AMC",
      "Fire Extinguisher Refilling",
      "Fire Extinguisher Inspection",
      "Fire Safety",
      "Fire Protection Equipment",
      "Annual Maintenance Contract",
      "Preventive Maintenance",
      "Facility Management",
      "Commercial Maintenance",
    ],

    images: [
      {
        url: articleImage,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Commercial fire extinguisher inspection, servicing and AMC maintenance",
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
        alt: "Fire extinguisher maintenance and fire safety AMC guide by AMC Services Private Limited",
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
      width: 1200,
      height: 630,
      encodingFormat: "image/jpeg",

      caption:
        "Commercial fire extinguisher inspection, servicing and preventive maintenance",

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
        "Fire Extinguisher Maintenance in AMC",

      alternativeHeadline:
        "Importance of Regular Inspection and Fire Safety",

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

      articleSection: "Fire Safety Maintenance",

      inLanguage: "en-IN",

      isAccessibleForFree: true,

      copyrightHolder: {
        "@id": `${siteUrl}/#organization`,
      },

      keywords: [
        "Fire Extinguisher Maintenance",
        "Fire Extinguisher AMC",
        "Fire Extinguisher Inspection",
        "Fire Extinguisher Refilling",
        "Fire Safety Maintenance",
        "Fire Protection Equipment",
        "Annual Maintenance Contract",
        "Preventive Maintenance",
        "Commercial Facility Maintenance",
      ],

      about: [
        {
          "@type": "Thing",
          name: "Fire Extinguisher Maintenance",
        },
        {
          "@type": "Thing",
          name: "Fire Extinguisher Inspection",
        },
        {
          "@type": "Thing",
          name: "Fire Extinguisher Refilling",
        },
        {
          "@type": "Thing",
          name: "Fire Safety Management",
        },
        {
          "@type": "Thing",
          name: "Annual Maintenance Contract",
        },
        {
          "@type": "Thing",
          name: "Fire Protection Equipment",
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
          "Business owners, facility managers, property managers, restaurants, hotels, hospitals, commercial offices, warehouses and industrial establishments",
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
          name: "Fire Extinguisher Maintenance",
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
        id="amc-fire-extinguisher-article-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      {/* Existing Article UI */}

      <FireExtinguisherMaintenanceArticle />
    </>
  );
}
