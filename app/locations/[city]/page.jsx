import { notFound } from "next/navigation";

import LocationLanding from "@/components/locations/LocationLanding";

import {
  locations,
  getLocation,
} from "../location-data";

// ==========================================
// SEO CONFIGURATION
// ==========================================

const siteUrl = "https://amc.liaisonbank.com";

const companyName = "AMC Services Private Limited";

const locationsUrl = `${siteUrl}/locations`;

const imageUrl = `${siteUrl}/images/locations-og-image.png`;

const imageAlt =
  "AMC service locations and urban property maintenance";

// ==========================================
// STATIC ROUTES
// ==========================================

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.values(locations)
    .filter(
      (location) =>
        location.published &&
        location.slug &&
        location.name
    )
    .map((location) => ({
      city: location.slug,
    }));
}

// ==========================================
// PUBLISHED LOCATION
// ==========================================

function getPublishedLocation(city) {
  const location = getLocation(city);

  if (
    !location?.published ||
    !location.slug ||
    !location.name
  ) {
    notFound();
  }

  return location;
}

// ==========================================
// DYNAMIC SEO CONFIGURATION
// ==========================================

function getLocationSeo(location) {
  const url =
    `${locationsUrl}/${encodeURIComponent(location.slug)}`;

  const title =
    `AMC Services in ${location.name} | ${companyName}`;

  const description =
    `Explore annual maintenance contract services in ${location.name} by ${companyName}, including fire safety, electrical audits, pest control and water tank cleaning.`;

  return {
    url,
    title,
    description,
  };
}

// ==========================================
// GENERATE METADATA
// ==========================================

export async function generateMetadata({ params }) {
  const { city } = await params;

  const location = getPublishedLocation(city);

  const { url, title, description } =
    getLocationSeo(location);

  return {
    title: {
      absolute: title,
    },

    description,

    alternates: {
      canonical: url,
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

    // ======================================
    // OPEN GRAPH
    // ======================================

    openGraph: {
      type: "website",

      locale: "en_IN",

      siteName: companyName,

      url,

      title,

      description,

      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          type: "image/png",
          alt: imageAlt,
        },
      ],
    },

    // ======================================
    // TWITTER
    // ======================================

    twitter: {
      card: "summary_large_image",

      title,

      description,

      images: [
        {
          url: imageUrl,
          alt: imageAlt,
        },
      ],
    },
  };
}

// ==========================================
// CITY STRUCTURED DATA
// ==========================================

function getLocationSchema(location) {
  const { url, title, description } =
    getLocationSeo(location);

  const cityEntity = {
    "@type": "City",

    "@id": `${url}#city`,

    name: location.name,

    ...(location.state || location.country
      ? {
          containedInPlace: location.state
            ? {
                "@type": "AdministrativeArea",

                name: location.state,

                containedInPlace: {
                  "@type": "Country",

                  name: location.country || "India",
                },
              }
            : {
                "@type": "Country",

                name: location.country,
              },
        }
      : {}),
  };

  return {
    "@context": "https://schema.org",

    "@graph": [
      // ====================================
      // WEBPAGE SCHEMA
      // ====================================

      {
        "@type": "WebPage",

        "@id": `${url}#webpage`,

        url,

        name: title,

        description,

        inLanguage: "en-IN",

        isPartOf: {
          "@id": `${siteUrl}/#website`,
        },

        publisher: {
          "@id": `${siteUrl}/#organization`,
        },

        about: {
          "@id": `${url}#city`,
        },

        mainEntity: {
          "@id": `${url}#service`,
        },

        primaryImageOfPage: {
          "@id": `${url}#primaryimage`,
        },

        breadcrumb: {
          "@id": `${url}#breadcrumb`,
        },
      },

      // ====================================
      // IMAGE OBJECT
      // ====================================

      {
        "@type": "ImageObject",

        "@id": `${url}#primaryimage`,

        url: imageUrl,

        contentUrl: imageUrl,

        width: 1200,

        height: 630,

        encodingFormat: "image/png",

        caption: imageAlt,
      },

      // ====================================
      // CITY ENTITY
      // ====================================

      cityEntity,

      // ====================================
      // LOCAL SERVICE SCHEMA
      // ====================================

      {
        "@type": "Service",

        "@id": `${url}#service`,

        name: `AMC Services in ${location.name}`,

        serviceType:
          "Annual Maintenance Contract Services",

        url,

        description,

        provider: {
          "@id": `${siteUrl}/#organization`,
        },

        areaServed: {
          "@id": `${url}#city`,
        },
      },

      // ====================================
      // BREADCRUMB SCHEMA
      // ====================================

      {
        "@type": "BreadcrumbList",

        "@id": `${url}#breadcrumb`,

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

            name: "Service Locations",

            item: locationsUrl,
          },

          {
            "@type": "ListItem",

            position: 3,

            name: location.name,

            item: url,
          },
        ],
      },
    ],
  };
}

// ==========================================
// CITY LANDING PAGE
// ==========================================

export default async function CityPage({ params }) {
  const { city } = await params;

  const location = getPublishedLocation(city);

  const schema = getLocationSchema(location);

  return (
    <>
      {/* CITY SEO STRUCTURED DATA */}

      <script
        id="amc-city-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      {/* EXISTING LOCATION LANDING COMPONENT */}

      <LocationLanding location={location} />
    </>
  );
}