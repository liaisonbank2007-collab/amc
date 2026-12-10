import AMCNavbar from "@/components/Navbar/Navbar.jsx";
import LocationDirectory from "@/components/locations/LocationDirectory";

import {
  locations,
  getPublishedServices,
} from "./location-data";

import "./location.scss";

export const metadata = {
  title: "AMC Service Locations in India | Liaison Bank",

  description:
    "Explore Liaison Bank annual maintenance contract service locations in Mumbai, Navi Mumbai and other supported cities.",

  alternates: {
    canonical: "/locations",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Our Service Locations | Liaison Bank",
    description:
      "Find annual maintenance contract services in your city.",
    url: "/locations",
    type: "website",
  },
};

export default function LocationsPage() {
  const cityLocations = Object.values(locations)
    .filter((location) => location.published)
    .map((location) => ({
      slug: location.slug,
      name: location.name,
      state: location.state,
      country: location.country || "India",
      description: location.description,
      regions: location.regions || [],
      serviceCount: getPublishedServices(location.slug).length,
    }));

  return (
    <>
      <AMCNavbar />

      <LocationDirectory locations={cityLocations} />
    </>
  );
}