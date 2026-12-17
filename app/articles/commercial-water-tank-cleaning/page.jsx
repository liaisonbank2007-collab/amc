// app/articles/commercial-water-tank-cleaning/page.jsx

import WaterTankCleaningArticle from "./WaterTankCleaningArticle";

// ==========================================
// SEO CONFIGURATION
// ==========================================

const siteUrl = "https://amc.liaisonbank.com";
const companyName = "AMC Services Private Limited";
const pageUrl = `${siteUrl}/articles/commercial-water-tank-cleaning`;

const seoTitle =
  "Commercial Water Tank Cleaning AMC Guide | AMC Services Private Limited";

const seoDescription =
  "Explore commercial water tank cleaning AMC, disinfection, cleaning schedules and preventive maintenance for businesses in Mumbai and Navi Mumbai.";

const articleImage = `${siteUrl}/images/commercial-water-tank-article.jpg`;

const imageAlt =
  "Professional commercial water tank cleaning and AMC maintenance services";

const articleTags = [
  "Water Tank Cleaning",
  "Annual Maintenance Contract",
  "Commercial Water Tank Cleaning",
  "Water Hygiene",
  "Preventive Maintenance",
  "Facility Management",
  "Commercial Maintenance",
];

// ==========================================
// PAGE METADATA
// ==========================================

export const metadata = {
  title: {
    absolute: seoTitle,
  },

  description: seoDescription,

  authors: [
    {
      name: companyName,
      url: `${siteUrl}/`,
    },
  ],

  creator: companyName,
  publisher: companyName,
  category: "Water Tank Cleaning and Maintenance",

  alternates: {
    canonical: pageUrl,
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

  openGraph: {
    type: "article",
    locale: "en_IN",
    siteName: companyName,
    url: pageUrl,
    title: seoTitle,
    description: seoDescription,
    section: "Water Tank Cleaning",
    tags: articleTags,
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
// ARTICLE STRUCTURED DATA
// ==========================================

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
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

    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      url: pageUrl,
      headline: "Commercial Water Tank Cleaning in AMC",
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
        "@id": `${siteUrl}/#organization`,
      },
      publisher: {
        "@id": `${siteUrl}/#organization`,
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
        "Commercial Water Tank Cleaning",
        "Annual Maintenance Contract",
        "Water Tank Disinfection",
        "Water Hygiene Management",
        "Preventive Maintenance",
        "Commercial Facility Maintenance",
      ].map((name) => ({
        "@type": "Thing",
        name,
      })),
      audience: {
        "@type": "Audience",
        audienceType:
          "Business owners, facility managers, property managers, hotels, restaurants, hospitals and industrial establishments",
      },
    },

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
      <script
        id="amc-water-tank-cleaning-article-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <WaterTankCleaningArticle />
    </>
  );
}
