import { notFound } from "next/navigation";

import LocationLanding from "@/components/locations/LocationLanding";

import {
  locations,
  getLocation,
  getLocationService,
  getPublishedServices,
} from "../../location-data";

// ==========================================
// SEO CONFIGURATION
// ==========================================

const siteUrl = "https://amc.liaisonbank.com";
const companyName = "AMC Services Private Limited";
const locationsUrl = `${siteUrl}/locations`;
const defaultImage = `${siteUrl}/images/locations-og-image.png`;

export const dynamicParams = false;

// ==========================================
// PUBLISHED ROUTES
// ==========================================

export function generateStaticParams() {
  return Object.values(locations)
    .filter((location) =>
      location.published && location.slug && location.name
    )
    .flatMap((location) =>
      getPublishedServices(location.slug)
        .filter((service) => service.slug)
        .map((service) => ({
          city: location.slug,
          service: service.slug,
        }))
    );
}

function getPublishedLocationService(city, service) {
  const location = getLocation(city);

  if (!location?.published || !location.slug || !location.name) {
    notFound();
  }

  const publishedService = getPublishedServices(location.slug)
    .find((item) => item.slug === service);

  if (!publishedService) notFound();

  const serviceData = getLocationService(location.slug, service);

  if (!serviceData?.name) notFound();

  return { location, serviceData, serviceSlug: publishedService.slug };
}

// ==========================================
// SERVICE IMAGE
// ==========================================

// Use a dedicated service image if location-data provides a
// public absolute HTTP(S) URL or root-relative image path.
function getPublicImageUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;

  const path = value.trim();
  if (!/^https?:\/\//i.test(path) && !/^\/(?!\/)/.test(path)) {
    return null;
  }

  try {
    const url = new URL(path, siteUrl);
    return ["https:", "http:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

function getServiceImage(serviceData) {
  const image =
    getPublicImageUrl(serviceData.ogImage) ||
    getPublicImageUrl(serviceData.serviceImage) ||
    getPublicImageUrl(serviceData.image);

  if (image) {
    return {
      url: image,
      alt: `${serviceData.name} maintenance services`,
    };
  }

  return {
    url: defaultImage,
    width: 1200,
    height: 630,
    type: "image/png",
    alt: "AMC service locations and urban property maintenance",
  };
}

// ==========================================
// DYNAMIC SEO CONFIGURATION
// ==========================================

function getServiceSeo(location, serviceData, serviceSlug) {
  const cityUrl = `${locationsUrl}/${encodeURIComponent(location.slug)}`;
  const url = `${cityUrl}/${encodeURIComponent(serviceSlug)}`;

  const title =
    `${serviceData.name} in ${location.name} | ${companyName}`;

  const serviceDescription =
    typeof serviceData.description === "string"
      ? serviceData.description.trim().replace(/\bLiaison\s*Bank(?:\s+AMC)?\b/gi, companyName)
      : "";

  const description = serviceDescription
    ? `${serviceDescription.replace(/[.!?]+$/, "")}. Available for eligible properties in ${location.name}. Contact ${companyName} for maintenance enquiries.`
    : `Explore ${serviceData.name} in ${location.name} by ${companyName}. Request a maintenance quotation for eligible properties.`;

  return {
    cityUrl,
    url,
    title,
    description,
    image: getServiceImage(serviceData),
  };
}

// ==========================================
// GENERATE METADATA
// ==========================================

export async function generateMetadata({ params }) {
  const { city, service } = await params;

  const { location, serviceData, serviceSlug } =
    getPublishedLocationService(city, service);

  const { url, title, description, image } =
    getServiceSeo(location, serviceData, serviceSlug);

  return {
    title: { absolute: title },
    description,

    alternates: { canonical: url },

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
      url,
      title,
      description,
      images: [image],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}

// ==========================================
// LOCATION-SPECIFIC SERVICE STRUCTURED DATA
// ==========================================

function getServiceSchema(location, serviceData, serviceSlug) {
  const { cityUrl, url, title, description, image } =
    getServiceSeo(location, serviceData, serviceSlug);

  return {
    "@context": "https://schema.org",

    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${siteUrl}/#website` },
        publisher: { "@id": `${siteUrl}/#organization` },
        about: { "@id": `${cityUrl}#city` },
        mainEntity: { "@id": `${url}#service` },
        primaryImageOfPage: { "@id": `${url}#primaryimage` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "ImageObject",
        "@id": `${url}#primaryimage`,
        url: image.url,
        contentUrl: image.url,
        ...(image.width ? { width: image.width } : {}),
        ...(image.height ? { height: image.height } : {}),
        ...(image.type ? { encodingFormat: image.type } : {}),
        caption: image.alt,
      },
      {
        "@type": "City",
        "@id": `${cityUrl}#city`,
        name: location.name,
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
              name: location.country || "India",
            },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `${serviceData.name} in ${location.name}`,
        serviceType: serviceData.name,
        url,
        description,
        provider: { "@id": `${siteUrl}/#organization` },
        areaServed: { "@id": `${cityUrl}#city` },
      },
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
            item: cityUrl,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: serviceData.name,
            item: url,
          },
        ],
      },
    ],
  };
}

// ==========================================
// SERVICE LOCATION PAGE
// ==========================================

export default async function ServiceLocationPage({ params }) {
  const { city, service } = await params;

  const { location, serviceData, serviceSlug } =
    getPublishedLocationService(city, service);

  const schema =
    getServiceSchema(location, serviceData, serviceSlug);

  return (
    <>
      <script
        id="amc-location-service-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />

      <LocationLanding
        location={location}
        service={serviceData}
      />
    </>
  );
}
