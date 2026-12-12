import HomeClient from "./HomeClient";

const siteUrl = "https://amc.liaisonbank.com";
const title = "Annual Maintenance Contract (AMC) Services | Liaison Bank";
const description = "Liaison Bank provides AMC services in Mumbai and Navi Mumbai, including fire safety, electrical audits, PNG maintenance, pest control and water tank cleaning.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", locale: "en_IN", siteName: "Liaison Bank AMC",
    url: siteUrl, title, description,
    images: [{ url: "/images/amc-og-image.png", width: 1200, height: 630, alt: "Liaison Bank AMC Services" }],
  },
};

const slugify = (str = "") =>
  String(str).toLowerCase().trim().replace(/\u00a0/g, " ").replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-").replace(/^-|-$/g, "");

async function getServices() {
  try {
    const base = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL;
    if (!base) throw new Error("Missing backend URL");
    const res = await fetch(`${base.replace(/\/+$/, "")}/services`, { cache: "no-store" });
    if (!res.ok) throw new Error(`Services API HTTP ${res.status}`);
    const json = await res.json();
      const raw = [
        json,
        json?.data,
        json?.message,
        json?.data?.services,
        json?.message?.services,
      ].find(Array.isArray) || [];

      const mapped = raw
        .map((item, index) => {
          const title =
            typeof item === "string"
              ? item
              : item.amc_type ||
                item.amcType ||
                item.name ||
                item.title ||
                "";

          const slug = item?.slug || slugify(title);

          const image =
            item?.serviceImage ||
            item?.service_image ||
            item?.image ||
            "";

          return {
            id: slug,
            slug,
            href: `/services/${slug}`,

            number: String(index + 1).padStart(2, "0"),

            title,

            description:
              item?.description ||
              item?.amc_type_description ||
              item?.short_description ||
              `Annual maintenance contract covering ${title.toLowerCase()} with scheduled inspections, preventive servicing and priority support.`,

            images: Array.isArray(item?.images)
              ? item.images
              : image
                ? [image]
                : [],

            items: [
              "Scheduled inspections",
              "Preventive servicing",
              "Priority support",
            ],
          };
        })
        .filter((service) => service.title && service.slug);

    return { services: mapped, error: null };
  } catch (error) {
    console.error("Homepage services fetch failed:", error);
    return { services: [], error: "Unable to load AMC services" };
  }
}

export default async function Page() {
  const { services, error } = await getServices();
  return <HomeClient initialServices={services} servicesError={error} />;
}
