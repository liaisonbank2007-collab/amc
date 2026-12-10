import { notFound } from "next/navigation";

import LocationLanding from "@/components/locations/LocationLanding";

import {
  locations,
  getLocation,
} from "../location-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.values(locations)
    .filter((location) => location.published)
    .map((location) => ({
      city: location.slug,
    }));
}

export async function generateMetadata({ params }) {
  const { city } = await params;
  const location = getLocation(city);

  if (!location) return {};

  const title = `AMC Services in ${location.name} | Liaison Bank`;

  const description =
    `Annual Maintenance Contract services in ${location.name}. ` +
    `Fire safety, electrical audit, pest control, water tank cleaning ` +
    `and maintenance solutions. Request an AMC quote.`;

  return {
    title,
    description,

    alternates: {
      canonical: `/locations/${city}`,
    },

    robots: {
      index: true,
      follow: true,
    },

    openGraph: {
      title,
      description,
      url: `/locations/${city}`,
      type: "website",
      siteName: "Liaison Bank",
    },
  };
}

export default async function CityPage({ params }) {
  const { city } = await params;
  const location = getLocation(city);

  if (!location) notFound();

  return <LocationLanding location={location} />;
}