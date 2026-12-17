import ElectricalAuditArticle from "./ElectricalAuditArticle";

// ==========================================
// WEBSITE CONFIGURATION
// ==========================================

const siteUrl = "https://amc.liaisonbank.com";

const siteName = "AMC Services Private Limited";

const pageUrl = `${siteUrl}/articles/importance-of-electrical-audits`;

const articleImage = `${siteUrl}/images/electrical-audit-article.jpg`;

// ==========================================
// SEO CONFIGURATION
// ==========================================

const seoTitle = "Importance of Electrical Audits in AMC";

const fullTitle = `${seoTitle} | ${siteName}`;

const seoDescription =
  "Learn how electrical safety audits, thermal inspections and preventive AMC maintenance help businesses in Mumbai and Navi Mumbai reduce electrical risks.";

const articleHeadline =
  "Importance of Electrical Audits in AMC";

const articleSubtitle =
  "Ensuring Safety, Reliability and Business Continuity";

const imageAlt =
  "Electrical safety audit and thermal inspection of commercial electrical panels";

// ==========================================
// PAGE METADATA
// ==========================================

export const metadata = {
  title: { absolute: fullTitle },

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

  category: "Electrical Safety and Preventive Maintenance",

  // ==========================================
  // CANONICAL URL
  // ==========================================

  alternates: {
    canonical: pageUrl,
  },

  // ==========================================
  // SEARCH ENGINE ROBOTS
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
  // OPEN GRAPH
  // ==========================================

  openGraph: {
    title: fullTitle,

    description: seoDescription,

    url: pageUrl,

    siteName,

    locale: "en_IN",

    type: "article",

    section: "Electrical Safety and Maintenance",

    tags: [
      "Electrical Audit",
      "Electrical Safety Audit",
      "Electrical Audit AMC",
      "Electrical Maintenance",
      "Thermal Imaging",
      "Electrical Panel Inspection",
      "Electrical Safety Compliance",
      "Preventive Maintenance",
      "Annual Maintenance Contract",
      "Commercial Maintenance",
      "Industrial Maintenance",
    ],

    images: [
      {
        url: articleImage,
        width: 1200,
        height: 630,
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

    title: fullTitle,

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
    // ==========================================
    // WEBPAGE SCHEMA
    // ==========================================

    {
      "@type": "WebPage",

      "@id": `${pageUrl}#webpage`,

      url: pageUrl,

      name: fullTitle,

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

    // ==========================================
    // IMAGE SCHEMA
    // ==========================================

    {
      "@type": "ImageObject",

      "@id": `${pageUrl}#primaryimage`,

      url: articleImage,

      contentUrl: articleImage,
      width: 1200,
      height: 630,
      encodingFormat: "image/jpeg",

      caption: imageAlt,

      inLanguage: "en-IN",
    },

    // ==========================================
    // ARTICLE SCHEMA
    // ==========================================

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

      articleSection: "Electrical Safety and Maintenance",

      inLanguage: "en-IN",

      isAccessibleForFree: true,

      copyrightHolder: {
        "@id": `${siteUrl}/#organization`,
      },

      keywords: [
        "Electrical Audit",
        "Electrical Safety Audit",
        "Electrical Audit AMC",
        "Electrical Panel Inspection",
        "Electrical Load Assessment",
        "Electrical Thermal Imaging",
        "Electrical Preventive Maintenance",
        "Electrical Safety Compliance",
        "Annual Maintenance Contract",
        "Commercial Electrical Maintenance",
        "Industrial Electrical Maintenance",
      ],

      about: [
        {
          "@type": "Thing",
          name: "Electrical Safety Audit",
        },
        {
          "@type": "Thing",
          name: "Electrical Maintenance",
        },
        {
          "@type": "Thing",
          name: "Electrical Panel Inspection",
        },
        {
          "@type": "Thing",
          name: "Electrical Load Assessment",
        },
        {
          "@type": "Thing",
          name: "Thermal Imaging",
        },
        {
          "@type": "Thing",
          name: "Electrical Earthing Inspection",
        },
        {
          "@type": "Thing",
          name: "Electrical Risk Assessment",
        },
        {
          "@type": "Thing",
          name: "Preventive Maintenance",
        },
        {
          "@type": "Thing",
          name: "Annual Maintenance Contract",
        },
      ],

      audience: {
        "@type": "Audience",

        audienceType:
          "Business owners, facility managers, property managers, commercial offices, restaurants, hotels, hospitals, manufacturing units and retail establishments",
      },
    },

    // ==========================================
    // BREADCRUMB SCHEMA
    // ==========================================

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

          name: "Importance of Electrical Audits",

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
      <script
        id="amc-electrical-audit-article-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <ElectricalAuditArticle />
    </>
  );
}
