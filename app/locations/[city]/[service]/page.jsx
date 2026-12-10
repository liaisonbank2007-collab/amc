import { notFound } from "next/navigation";

import LocationLanding from "@/components/locations/LocationLanding";

import {
  locations,
  getLocation,
  getLocationService,
  getPublishedServices,
} from "../../location-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.values(locations)
    .filter((location) => location.published)
    .flatMap((location) =>
      getPublishedServices(location.slug).map((service) => ({
        city: location.slug,
        service: service.slug,
      }))
    );
}

export async function generateMetadata({ params }) {
  const { city, service } = await params;

  const location = getLocation(city);
  const serviceData = getLocationService(city, service);

  if (!location || !serviceData) return {};

  const title =
    `${serviceData.name} in ${location.name} | Liaison Bank`;

  const description =
    `${serviceData.description} Available for eligible properties ` +
    `in ${location.name}. Contact Liaison Bank for maintenance enquiries.`;

  return {
    title,
    description,

    alternates: {
      canonical: `/locations/${city}/${service}`,
    },

    robots: {
      index: true,
      follow: true,
    },

    openGraph: {
      title,
      description,
      url: `/locations/${city}/${service}`,
      type: "website",
      siteName: "Liaison Bank",
    },
  };
}

export default async function ServiceLocationPage({ params }) {
  const { city, service } = await params;

  const location = getLocation(city);
  const serviceData = getLocationService(city, service);

  if (!location || !serviceData) {
    notFound();
  }

  return (
    <LocationLanding
      location={location}
      service={serviceData}
    />
  );
}