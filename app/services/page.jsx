
import AMCServicesPage from "./AMCServicesPage";

import {
  getAMCServices,
  getServiceImage,
  SITE_URL,
  SERVICES_PATH,
} from "./amc-api";

// ==========================================
// COMPANY CONFIGURATION
// ==========================================

const siteUrl = SITE_URL.replace(/\/+$/, "");

const companyName = "AMC Services Private Limited";

const servicesPath = `/${SERVICES_PATH.replace(
  /^\/+|\/+$/g,
  ""
)}`;

const pageUrl = `${siteUrl}${servicesPath}`;

const title =
  "Annual Maintenance Contract Services in Mumbai | AMC Services Private Limited";

const description =
  "Explore annual maintenance contract services from AMC Services Private Limited in Mumbai and Navi Mumbai, including fire safety, fire extinguisher refilling, electrical audits, PNG maintenance, pest control, water tank cleaning and license renewal services.";

const ogImage = `${siteUrl}/images/amc-og-image.png`;

const organizationId = `${siteUrl}/#organization`;

const websiteId = `${siteUrl}/#website`;

// ==========================================
// SERVICES PAGE SEO METADATA
// ==========================================

export const metadata = {
  title: {
    absolute: title,
  },

  description,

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
  // OPEN GRAPH
  // ========================================

  openGraph: {
    type: "website",

    locale: "en_IN",

    siteName: companyName,

    url: pageUrl,

    title,

    description,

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
  // TWITTER / X
  // ========================================

  twitter: {
    card: "summary_large_image",

    title,

    description,

    images: [ogImage],
  },
};

// ==========================================
// SERVICE URL GENERATOR
// ==========================================

function getServiceUrl(slug) {
  return `${pageUrl}/${encodeURIComponent(slug)}`;
}

// ==========================================
// SERVICES PAGE STRUCTURED DATA
// ==========================================

function generateStructuredData(services) {
  const breadcrumbId = `${pageUrl}#breadcrumb`;

  const serviceListId = `${pageUrl}#services`;

  return {
    "@context": "https://schema.org",

    "@graph": [
      // ====================================
      // COLLECTION PAGE
      // ====================================

      {
        "@type": "CollectionPage",

        "@id": `${pageUrl}#webpage`,

        url: pageUrl,

        name: title,

        description,

        isPartOf: {
          "@id": websiteId,
        },

        about: {
          "@id": organizationId,
        },

        publisher: {
          "@id": organizationId,
        },

        primaryImageOfPage: {
          "@type": "ImageObject",

          url: ogImage,

          width: 1200,

          height: 630,
        },

        breadcrumb: {
          "@id": breadcrumbId,
        },

        ...(services.length
          ? {
              mainEntity: {
                "@id": serviceListId,
              },
            }
          : {}),

        inLanguage: "en-IN",
      },

      // ====================================
      // BREADCRUMB STRUCTURED DATA
      // ====================================

      {
        "@type": "BreadcrumbList",

        "@id": breadcrumbId,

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
      // DYNAMIC SERVICE LIST
      // ====================================

      ...(services.length
        ? [
            {
              "@type": "ItemList",

              "@id": serviceListId,

              name: "Annual Maintenance Contract Services",

              description:
                "Professional annual maintenance contract services offered by AMC Services Private Limited in Mumbai and Navi Mumbai.",

              numberOfItems: services.length,

              itemListElement: services.map(
                (service, index) => {
                  const serviceUrl =
                    getServiceUrl(service.slug);

                  return {
                    "@type": "ListItem",

                    position: index + 1,

                    name: service.title,

                    url: serviceUrl,

                    item: {
                      "@type": "Service",

                      "@id": `${serviceUrl}#service`,

                      name: service.title,

                      serviceType: service.title,

                      url: serviceUrl,

                      ...(service.desc
                        ? {
                            description: service.desc,
                          }
                        : {}),

                      provider: {
                        "@id": organizationId,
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
                }
              ),
            },
          ]
        : []),
    ],
  };
}

// ==========================================
// SERVICES SERVER COMPONENT
// ==========================================

export default async function Page() {
  const data = await getAMCServices();

  // ========================================
  // MAP DYNAMIC API SERVICES
  // ========================================

  const services = (
    Array.isArray(data) ? data : []
  )
    .map((service) => ({
      id: service.id,

      title:
        service.amcType ||
        service.amc_type ||
        service.title ||
        service.name ||
        "",

      slug: service.slug || "",

      desc: service.description || "",

      icon: getServiceImage(service.serviceImage),

      tag: service.tag || "AMC Service",

      shortTitle:
        service.shortTitle ||
        service.amcType ||
        service.amc_type ||
        service.title ||
        service.name ||
        "",
    }))
    .filter(
      (service) =>
        service.title && service.slug
    );

  // ========================================
  // GENERATE PAGE STRUCTURED DATA
  // ========================================

  const structuredData =
    generateStructuredData(services);

  // ========================================
  // RENDER SERVICES PAGE
  // ========================================

  return (
    <>
      {/* SERVICES PAGE SEO STRUCTURED DATA */}

      <script
        id="amc-services-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            structuredData
          ).replace(/</g, "\\u003c"),
        }}
      />

      {/* SERVICES CLIENT COMPONENT */}

      <AMCServicesPage services={services} />
    </>
  );
}
