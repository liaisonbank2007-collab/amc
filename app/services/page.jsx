
import AMCServicesPage from "./AMCServicesPage";

import {
  getAMCServices,
  getServiceImage,
  SITE_URL,
  SERVICES_PATH,
} from "./amc-api";

// ==========================================
// SEO CONFIGURATION
// ==========================================

const companyName = "AMC Services Private Limited";

const brandName = "Liaison Bank AMC";

const pageUrl = `${SITE_URL.replace(/\/+$/, "")}/${SERVICES_PATH.replace(/^\/+|\/+$/g, "")}`;

const seoTitle =
  "AMC Services in Mumbai | AMC Services Private Limited";

const seoDescription =
  "AMC Services Private Limited provides annual maintenance contracts in Mumbai and Navi Mumbai, including fire safety, electrical audits, PNG maintenance, pest control, water tank cleaning and license renewal assistance.";

const ogImage = "/images/amc-og-image.png";

// ==========================================
// PAGE SEO METADATA
// ==========================================

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    absolute: seoTitle,
  },

  description: seoDescription,

  applicationName: companyName,

  authors: [
    {
      name: companyName,
      url: SITE_URL,
    },
  ],

  creator: companyName,

  publisher: companyName,

  category: "Annual Maintenance Contract Services",

  // ========================================
  // CANONICAL URL
  // ========================================

  alternates: {
    canonical: pageUrl,
  },

  // ========================================
  // SEARCH ENGINE ROBOTS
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
  // OPEN GRAPH SEO
  // ========================================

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

        alt: `${companyName} - Annual Maintenance Contract Services`,

        type: "image/png",
      },
    ],
  },

  // ========================================
  // TWITTER / X SEO
  // ========================================

  twitter: {
    card: "summary_large_image",

    title: seoTitle,

    description: seoDescription,

    images: [ogImage],
  },
};

// ==========================================
// GENERATE STRUCTURED DATA
// ==========================================

function generateStructuredData(services) {
  const siteUrl = SITE_URL.replace(/\/+$/, "");

  return {
    "@context": "https://schema.org",

    "@graph": [
      // ====================================
      // COLLECTION PAGE SCHEMA
      // ====================================

      {
        "@type": "CollectionPage",

        "@id": `${pageUrl}#webpage`,

        url: pageUrl,

        name: seoTitle,

        description: seoDescription,

        isPartOf: {
          "@id": `${siteUrl}/#website`,
        },

        about: {
          "@id": `${siteUrl}/#organization`,
        },

        publisher: {
          "@id": `${siteUrl}/#organization`,
        },

        inLanguage: "en-IN",

        breadcrumb: {
          "@id": `${pageUrl}#breadcrumb`,
        },

        mainEntity: {
          "@id": `${pageUrl}#services`,
        },
      },

      // ====================================
      // BREADCRUMB SCHEMA
      // ====================================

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

            name: "AMC Services",

            item: pageUrl,
          },
        ],
      },

      // ====================================
      // DYNAMIC SERVICE LIST SCHEMA
      // ====================================

      {
        "@type": "ItemList",

        "@id": `${pageUrl}#services`,

        name: "Annual Maintenance Contract Services",

        description:
          "Professional AMC services offered by AMC Services Private Limited in Mumbai and Navi Mumbai.",

        numberOfItems: services.length,

        itemListElement: services.map((service, index) => {
          const serviceUrl =
            `${pageUrl}/${encodeURIComponent(service.slug)}`;

          return {
            "@type": "ListItem",

            position: index + 1,

            item: {
              "@type": "Service",

              "@id": `${serviceUrl}#service`,

              name: service.title,

              serviceType: service.title,

              url: serviceUrl,

              ...(service.desc
                ? { description: service.desc }
                : {}),

              provider: {
                "@id": `${siteUrl}/#organization`,
              },

              areaServed: [
                {
                  "@type": "City",
                  name: "Mumbai",
                },
                {
                  "@type": "City",
                  name: "Navi Mumbai",
                },
              ],
            },
          };
        }),
      },
    ],
  };
}

// ==========================================
// SERVICES SERVER COMPONENT
// ==========================================

export default async function Page() {
  const data = await getAMCServices();

  // ========================================
  // MAP API SERVICES
  // ========================================

  const services = data.map((service) => ({
    id: service.id,

    title: service.amcType,

    slug: service.slug,

    desc: service.description || "",

    icon: getServiceImage(service.serviceImage),

    tag: service.tag || "AMC Service",

    shortTitle:
      service.shortTitle || service.amcType,
  }));

  // ========================================
  // PREPARE SEO STRUCTURED DATA
  // ========================================

  const structuredData = generateStructuredData(
    services.filter(
      (service) => service.title && service.slug
    )
  );

  // ========================================
  // RENDER SERVICES PAGE
  // ========================================

  return (
    <>
      {/* SERVICES PAGE STRUCTURED DATA */}

      <script
        id="amc-services-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      {/* EXISTING CLIENT COMPONENT */}

      <AMCServicesPage services={services} />
    </>
  );
}
