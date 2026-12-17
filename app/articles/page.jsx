import ArticlesClient from "./ArticlesClient";

// ==========================================
// PAGE SEO CONFIGURATION
// ==========================================

const siteUrl = "https://amc.liaisonbank.com";
const pageUrl = `${siteUrl}/articles`;
const companyName = "AMC Services Private Limited";

const seoTitle =
  "AMC Articles, Maintenance Guides & Safety Insights | AMC Services Private Limited";

const seoDescription =
  "Explore AMC articles, maintenance guides and safety insights from AMC Services Private Limited on fire safety, electrical audits, pest control, water tank cleaning and facility maintenance in Mumbai and Navi Mumbai.";

const ogImage = `${siteUrl}/images/amc-og-image.png`;
const imageAlt = "AMC articles and maintenance guides by AMC Services Private Limited";

// ==========================================
// PAGE METADATA
// ==========================================

export const metadata = {
  title: { absolute: seoTitle },
  description: seoDescription,

  authors: [{ name: companyName, url: siteUrl }],
  creator: companyName,
  publisher: companyName,
  category: "Annual Maintenance and Facility Management",

  alternates: { canonical: pageUrl },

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
    type: "website",
    locale: "en_IN",
    siteName: companyName,
    url: pageUrl,
    title: seoTitle,
    description: seoDescription,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: imageAlt,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: seoTitle,
    description: seoDescription,
    images: [{ url: ogImage, alt: imageAlt }],
  },
};

// ==========================================
// ARTICLES DATA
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
// ARTICLES STRUCTURED DATA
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
      isPartOf: { "@id": `${siteUrl}/#website` },
      publisher: { "@id": `${siteUrl}/#organization` },
      primaryImageOfPage: { "@id": `${pageUrl}#primaryimage` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: { "@id": `${pageUrl}#article-list` },
      about: [
        "Annual Maintenance Contracts",
        "Fire Safety",
        "Electrical Audits",
        "Pest Control",
        "Water Tank Cleaning",
        "Facility Maintenance",
      ].map((name) => ({ "@type": "Thing", name })),
    },

    {
      "@type": "ImageObject",
      "@id": `${pageUrl}#primaryimage`,
      url: ogImage,
      contentUrl: ogImage,
      width: 1200,
      height: 630,
      encodingFormat: "image/png",
      caption: imageAlt,
    },

    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Articles", item: pageUrl },
      ],
    },

    {
      "@type": "ItemList",
      "@id": `${pageUrl}#article-list`,
      name: "AMC Articles and Maintenance Guides",
      numberOfItems: articles.length,
      itemListElement: articles.map((article, index) => {
        const articleUrl = `${pageUrl}/${article.slug}`;

        return {
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Article",
            "@id": `${articleUrl}#article`,
            url: articleUrl,
            headline: article.title,
            description: article.description,
            image: new URL(article.image, siteUrl).href,
            articleSection: article.category,
            inLanguage: "en-IN",
            publisher: { "@id": `${siteUrl}/#organization` },
          },
        };
      }),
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
        id="amc-articles-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <ArticlesClient />
    </>
  );
}
