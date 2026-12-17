import LocationDirectory from "@/components/locations/LocationDirectory";

import {
  locations,
  getPublishedServices,
} from "./location-data";

import "./location.scss";

// ==========================================
// SEO CONFIGURATION
// ==========================================

const siteUrl = "https://amc.liaisonbank.com";

const companyName = "AMC Services Private Limited";

const pageUrl = `${siteUrl}/locations`;

const imageUrl = `${siteUrl}/images/locations-og-image.png`;

const title =
  "AMC Service Locations | AMC Services Private Limited";

const description =
  "Explore AMC Services Private Limited service locations in Mumbai, Navi Mumbai and other supported cities for fire safety, electrical maintenance, pest control and water tank cleaning.";

const imageAlt =
  "AMC service locations across Mumbai and Navi Mumbai";

// ==========================================
// PAGE METADATA
// ==========================================

export const metadata = {
  title: {
    absolute: title,
  },

  description,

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
        url: imageUrl,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: imageAlt,
      },
    ],
  },

  // ========================================
  // TWITTER
  // ========================================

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

// ==========================================
// LOCATIONS STRUCTURED DATA
// ==========================================

function getLocationsSchema(cityLocations) {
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

        inLanguage: "en-IN",

        isPartOf: {
          "@id": `${siteUrl}/#website`,
        },

        publisher: {
          "@id": `${siteUrl}/#organization`,
        },

        about: {
          "@id": `${siteUrl}/#organization`,
        },

        primaryImageOfPage: {
          "@id": `${pageUrl}#primaryimage`,
        },

        breadcrumb: {
          "@id": `${pageUrl}#breadcrumb`,
        },

        mainEntity: {
          "@id": `${pageUrl}#locations`,
        },
      },

      // ====================================
      // IMAGE OBJECT
      // ====================================

      {
        "@type": "ImageObject",

        "@id": `${pageUrl}#primaryimage`,

        url: imageUrl,

        contentUrl: imageUrl,

        width: 1200,

        height: 630,

        encodingFormat: "image/png",

        caption: imageAlt,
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

            name: "Service Locations",

            item: pageUrl,
          },
        ],
      },

      // ====================================
      // DYNAMIC LOCATIONS LIST
      // ====================================

      {
        "@type": "ItemList",

        "@id": `${pageUrl}#locations`,

        name: "AMC Service Locations",

        numberOfItems: cityLocations.length,

        itemListElement: cityLocations.map(
          (location, index) => ({
            "@type": "ListItem",

            position: index + 1,

            name: location.name,

            url: `${pageUrl}/${encodeURIComponent(
              location.slug
            )}`,
          })
        ),
      },
    ],
  };
}

// ==========================================
// LOCATIONS PAGE
// ==========================================

export default function LocationsPage() {
  const cityLocations = Object.values(locations)
    .filter(
      (location) =>
        location.published &&
        location.slug &&
        location.name
    )
    .map((location) => ({
      slug: location.slug,

      name: location.name,

      state: location.state,

      country: location.country || "India",

      description: location.description,

      regions: location.regions || [],

      serviceCount: getPublishedServices(
        location.slug
      ).length,
    }));

  const schema = getLocationsSchema(cityLocations);

  return (
    <>
      {/* LOCATIONS SEO STRUCTURED DATA */}

      <script
        id="amc-locations-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      {/* LOCATIONS DIRECTORY */}

      <LocationDirectory locations={cityLocations} />
    </>
  );
}