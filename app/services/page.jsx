import AMCServicesPage from "./AMCServicesPage";

import {
  getAMCServices,
  getServiceImage,
  SITE_URL,
  SERVICES_PATH,
} from "./amc-api";

export const metadata = {
  title: "AMC Services in Mumbai | Liaison Bank",

  description:
    "Professional annual maintenance contract services in Mumbai and Navi Mumbai.",

  alternates: {
    canonical: `${SITE_URL}${SERVICES_PATH}`,
  },
};

export default async function Page() {
  const data = await getAMCServices();

  const services = data.map((service) => ({
    id: service.id,

    title: service.amcType,

    slug: service.slug,

    desc: service.description || "",

    icon: getServiceImage(service.serviceImage),

    tag: service.tag || "AMC Service",

    shortTitle: service.shortTitle || service.amcType,
  }));

  return <AMCServicesPage services={services} />;
}