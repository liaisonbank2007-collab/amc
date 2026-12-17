import SectorsClient from "./SectorsClient";

// ==========================================
// SEO CONFIGURATION
// ==========================================

const SITE = "https://amc.liaisonbank.com";

const COMPANY = "AMC Services Private Limited";

const URL = `${SITE}/sectors`;

const IMAGE = `${SITE}/images/sectors/sectors-og-image.png`;

const TITLE =
  "AMC Services for Residential, Commercial & Industrial Sectors | AMC Services Private Limited";

const DESCRIPTION =
  "Explore annual maintenance contract solutions from AMC Services Private Limited for residential properties, commercial establishments and industrial facilities in Mumbai and Navi Mumbai.";

const IMAGE_ALT =
  "Residential, commercial and industrial AMC services by AMC Services Private Limited";

// ==========================================
// SEO METADATA
// ==========================================

export const metadata = {
  title: {
    absolute: TITLE,
  },

  description: DESCRIPTION,

  alternates: {
    canonical: URL,
  },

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
  // OPEN GRAPH
  // ========================================

  openGraph: {
    type: "website",

    locale: "en_IN",

    siteName: COMPANY,

    url: URL,

    title: TITLE,

    description: DESCRIPTION,

    images: [
      {
        url: IMAGE,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: IMAGE_ALT,
      },
    ],
  },

  // ========================================
  // TWITTER / X
  // ========================================

  twitter: {
    card: "summary_large_image",

    title: TITLE,

    description: DESCRIPTION,

    images: [
      {
        url: IMAGE,
        alt: IMAGE_ALT,
      },
    ],
  },
};

// ==========================================
// STRUCTURED DATA
// ==========================================

const schema = {
  "@context": "https://schema.org",

  "@graph": [
    // ======================================
    // COLLECTION PAGE
    // ======================================

    {
      "@type": "CollectionPage",

      "@id": `${URL}#webpage`,

      url: URL,

      name: TITLE,

      description: DESCRIPTION,

      inLanguage: "en-IN",

      isPartOf: {
        "@id": `${SITE}/#website`,
      },

      publisher: {
        "@id": `${SITE}/#organization`,
      },

      about: {
        "@id": `${SITE}/#organization`,
      },

      primaryImageOfPage: {
        "@id": `${URL}#primaryimage`,
      },

      breadcrumb: {
        "@id": `${URL}#breadcrumb`,
      },

      mainEntity: {
        "@id": `${URL}#sectors`,
      },
    },

    // ======================================
    // SECTORS IMAGE SCHEMA
    // ======================================

    {
      "@type": "ImageObject",

      "@id": `${URL}#primaryimage`,

      url: IMAGE,

      contentUrl: IMAGE,

      width: 1200,

      height: 630,

      encodingFormat: "image/png",

      caption: IMAGE_ALT,
    },

    // ======================================
    // BREADCRUMB
    // ======================================

    {
      "@type": "BreadcrumbList",

      "@id": `${URL}#breadcrumb`,

      itemListElement: [
        {
          "@type": "ListItem",

          position: 1,

          name: "Home",

          item: `${SITE}/`,
        },

        {
          "@type": "ListItem",

          position: 2,

          name: "Sectors",

          item: URL,
        },
      ],
    },

    // ======================================
    // SECTORS LIST
    // ======================================

    {
      "@type": "ItemList",

      "@id": `${URL}#sectors`,

      name: "AMC Sectors We Serve",

      numberOfItems: 3,

      itemListElement: [
        ["Residential Sector", "residential"],
        ["Commercial Sector", "commercial"],
        ["Industrial Sector", "industrial"],
      ].map(([name, slug], index) => ({
        "@type": "ListItem",

        position: index + 1,

        name,

        url: `${URL}/${slug}`,
      })),
    },
  ],
};

// ==========================================
// PAGE COMPONENT
// ==========================================

export default function Page() {
  return (
    <>
      {/* SECTORS SEO STRUCTURED DATA */}

      <script
        id="amc-sectors-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <SectorsClient />
    </>
  );
}