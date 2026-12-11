
import ArticlesClient from "./ArticlesClient";

// ==========================================
// PAGE SEO CONFIGURATION
// ==========================================

const siteUrl = "https://amc.liaisonbank.com";

const pageUrl = `${siteUrl}/articles`;

const siteName = "Liaison Bank AMC";

const seoTitle =
  "AMC Articles, Maintenance Guides & Safety Insights";

const seoDescription =
  "Explore expert AMC articles, maintenance guides and safety insights on fire safety, electrical audits, pest control, water tank cleaning and facility maintenance in Mumbai, Navi Mumbai and India.";

const ogImage = `${siteUrl}/images/amc-og-image.png`;

// ==========================================
// PAGE METADATA
// ==========================================

export const metadata = {
  title: seoTitle,

  description: seoDescription,

  keywords: [
    "Liaison Bank AMC",
    "AMC Articles",
    "Annual Maintenance Contract Articles",
    "AMC Maintenance Guides",
    "Facility Maintenance Articles",
    "Building Maintenance Tips",
    "Commercial Maintenance Services",
    "Preventive Maintenance Guide",
    "Industrial Maintenance Articles",
    "Business Maintenance Tips",
    "Fire Safety Articles",
    "Fire Extinguisher Maintenance",
    "Fire Extinguisher Refilling Guide",
    "Electrical Audit Articles",
    "Electrical Safety Guidelines",
    "Pest Control Articles",
    "Commercial Kitchen Pest Control",
    "Restaurant Pest Control",
    "Water Tank Cleaning Guide",
    "Commercial Water Tank Cleaning",
    "Restaurant AMC Services",
    "Restaurant Maintenance Guide",
    "Commercial Building Maintenance",
    "Facility Management Insights",
    "Maintenance Safety Guidelines",
    "AMC Services Mumbai",
    "AMC Services Navi Mumbai",
    "AMC Services Maharashtra",
    "AMC Services India",
    "Annual Maintenance Contract India",
  ],

  authors: [
    {
      name: siteName,
      url: siteUrl,
    },
  ],

  creator: siteName,

  publisher: siteName,

  category: "Annual Maintenance and Facility Management",

  alternates: {
    canonical: pageUrl,
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    title: `${seoTitle} | ${siteName}`,
    description: seoDescription,
    url: pageUrl,
    siteName: siteName,
    locale: "en_IN",
    type: "website",

    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Liaison Bank AMC Articles and Maintenance Insights",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${seoTitle} | ${siteName}`,
    description: seoDescription,
    images: [ogImage],
  },
};

// ==========================================
// ARTICLES STRUCTURED DATA
// ==========================================

const articles = [
  {
    title: "Pest Control for Commercial Kitchens",
    slug: "pest-control-commercial-kitchens",
    category: "Pest Control",
    description:
      "Discover why regular pest control is essential for maintaining hygiene and safety in commercial kitchens.",
    image: "/images/pest-control-article.jpg",
  },
  {
    title: "Importance of Electrical Audits",
    slug: "importance-of-electrical-audits",
    category: "Electrical Audit",
    description:
      "Learn how scheduled electrical audits help identify risks and improve electrical safety.",
    image: "/images/electrical-audit-article.jpg",
  },
  {
    title: "Commercial Water Tank Cleaning",
    slug: "commercial-water-tank-cleaning",
    category: "Water Tank Cleaning",
    description:
      "Understand the importance of regular water tank cleaning and maintenance for businesses.",
    image: "/images/commercial-water-tank-article.jpg",
  },
  {
    title: "Fire Extinguisher Maintenance",
    slug: "fire-extinguisher-maintenance-amc",
    category: "Fire Safety",
    description:
      "Explore the importance of periodic fire extinguisher inspection, servicing and refilling.",
    image: "/images/FireExtinguisher-article.jpg",
  },
  {
    title: "Why Restaurants Need an AMC",
    slug: "why-restaurants-need-amc",
    category: "Annual Maintenance",
    description:
      "Find out how an annual maintenance contract supports restaurant safety and uninterrupted operations.",
    image: "/images/amcImg.png",
  },
];

// ==========================================
// JSON-LD SCHEMA
// ==========================================

const jsonLd = {
  "@context": "https://schema.org",

  "@graph": [
    {
      "@type": "CollectionPage",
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

      breadcrumb: {
        "@id": `${pageUrl}#breadcrumb`,
      },

      mainEntity: {
        "@id": `${pageUrl}#article-list`,
      },

      about: [
        {
          "@type": "Thing",
          name: "Annual Maintenance Contracts",
        },
        {
          "@type": "Thing",
          name: "Fire Safety",
        },
        {
          "@type": "Thing",
          name: "Electrical Audits",
        },
        {
          "@type": "Thing",
          name: "Pest Control",
        },
        {
          "@type": "Thing",
          name: "Water Tank Cleaning",
        },
        {
          "@type": "Thing",
          name: "Facility Maintenance",
        },
      ],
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
          item: pageUrl,
        },
      ],
    },

    // ======================================
    // ARTICLE LIST SCHEMA
    // ======================================

    {
      "@type": "ItemList",
      "@id": `${pageUrl}#article-list`,
      name: "AMC Articles and Maintenance Guides",
      numberOfItems: articles.length,

      itemListElement: articles.map((article, index) => ({
        "@type": "ListItem",
        position: index + 1,

        item: {
          "@type": "Article",
          "@id": `${pageUrl}/${article.slug}#article`,
          url: `${pageUrl}/${article.slug}`,
          headline: article.title,
          description: article.description,
          image: `${siteUrl}${article.image}`,
          articleSection: article.category,
          inLanguage: "en-IN",

          publisher: {
            "@id": `${siteUrl}/#organization`,
          },
        },
      })),
    },
  ],
};

// ==========================================
// ARTICLES PAGE
// ==========================================

export default function ArticlesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <ArticlesClient />
    </>
  );
}
