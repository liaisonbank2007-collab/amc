// app/about-us/page.jsx

import AboutUsPage from "@/components/AboutUsPage/AboutUsPage";

// ==========================================
// SEO CONFIGURATION
// ==========================================

const siteUrl = "https://amc.liaisonbank.com";
const companyName = "AMC Services Private Limited";
const pageUrl = `${siteUrl}/about-us`;

const seoTitle =
  "About AMC Services Private Limited | AMC Services in Mumbai";

const seoDescription =
  "Learn about AMC Services Private Limited, offering annual maintenance contracts, fire safety, electrical audits, PNG maintenance, pest control and water tank cleaning in Mumbai and Navi Mumbai.";

const ogImage = `${siteUrl}/images/amc-og-image.png`;
const imageAlt =
  "AMC Services Private Limited - Annual Maintenance Contract Services";

// ==========================================
// PAGE METADATA
// ==========================================

export const metadata = {
  title: {
    absolute: seoTitle,
  },

  description: seoDescription,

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
    images: [
      {
        url: ogImage,
        alt: imageAlt,
      },
    ],
  },
};

// ==========================================
// ABOUT PAGE STRUCTURED DATA
// ==========================================

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: seoTitle,
      description: seoDescription,
      inLanguage: "en-IN",

      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },

      about: {
        "@id": `${siteUrl}/#organization`,
      },

      mainEntity: {
        "@id": `${siteUrl}/#organization`,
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
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${siteUrl}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "About Us",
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
        id="amc-about-us-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <AboutUsPage />
    </>
  );
}
