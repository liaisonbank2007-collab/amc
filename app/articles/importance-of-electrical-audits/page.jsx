
import ElectricalAuditArticle from "./ElectricalAuditArticle";

// ==========================================
// WEBSITE CONFIGURATION
// ==========================================

const siteUrl = "https://amc.liaisonbank.com";

const siteName = "Liaison Bank AMC";

const pageUrl = `${siteUrl}/articles/importance-of-electrical-audits`;

const articleImage = `${siteUrl}/images/electrical-audit-article.jpg`;

const organizationLogo = `${siteUrl}/organization-logo.png`;

// ==========================================
// SEO CONFIGURATION
// ==========================================

const seoTitle = "Importance of Electrical Audits in AMC";

const fullTitle = `${seoTitle} | Liaison Bank`;

const seoDescription =
  "Learn how electrical safety audits, thermal inspections and preventive AMC maintenance help businesses in Mumbai and Navi Mumbai reduce electrical risks.";

const articleHeadline =
  "Importance of Electrical Audits in AMC";

const articleSubtitle =
  "Ensuring Safety, Reliability and Business Continuity";

const imageAlt =
  "Electrical safety audit and thermal inspection of commercial electrical panels";

const keywords = [
  "Electrical Audit",
  "Electrical Safety Audit",
  "Electrical Audit AMC",
  "Electrical Audit Services",
  "Electrical Safety Audit Services",
  "Electrical Audit Certificate AMC",
  "Importance of Electrical Audits",
  "Electrical Annual Maintenance Contract",
  "Electrical Maintenance AMC",
  "Electrical Preventive Maintenance",
  "Commercial Electrical Audit",
  "Industrial Electrical Audit",
  "Electrical Safety Inspection",
  "Electrical Panel Inspection",
  "Electrical Wiring Inspection",
  "Electrical Load Assessment",
  "Electrical Earthing Inspection",
  "Electrical Thermal Imaging",
  "Electrical Thermography Inspection",
  "Circuit Breaker Inspection",
  "Electrical Risk Assessment",
  "Electrical Safety Compliance",
  "Electrical Audit Checklist",
  "Electrical Audit Benefits",
  "Electrical Fire Hazard Prevention",
  "Commercial Electrical Maintenance",
  "Industrial Electrical Maintenance",
  "Electrical Audit for Restaurants",
  "Electrical Audit for Hotels",
  "Electrical Audit for Hospitals",
  "Electrical Audit for Offices",
  "Electrical Audit for Factories",
  "Electrical Audit for Shopping Malls",
  "Electrical Audit Mumbai",
  "Electrical Safety Audit Mumbai",
  "Electrical Audit AMC Mumbai",
  "Electrical Audit Services Mumbai",
  "Electrical Audit Navi Mumbai",
  "Electrical Safety Audit Navi Mumbai",
  "Electrical Maintenance Mumbai",
  "Electrical Audit Maharashtra",
  "Electrical Audit Services India",
  "Electrical Maintenance AMC India",
  "Liaison Bank AMC",
];

// ==========================================
// PAGE METADATA
// ==========================================

export const metadata = {
  title: seoTitle,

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

          "@id": `${siteUrl}/#logo`,

          url: organizationLogo,
        },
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
