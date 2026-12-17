import HomeClient from "./HomeClient";

// ==========================================
// COMPANY CONFIGURATION
// ==========================================

const siteUrl = "https://amc.liaisonbank.com";

const companyName = "AMC Services Private Limited";

const title =
  "AMC Services Private Limited | AMC Services in Mumbai";

const description =
  "AMC Services Private Limited provides annual maintenance contracts, fire safety, electrical audits, PNG maintenance, pest control, water tank cleaning and license renewal services in Mumbai and Navi Mumbai.";

const ogImage = "/images/amc-og-image.png";

// ==========================================
// HOMEPAGE SEO METADATA
// ==========================================

export const metadata = {
  title: {
    absolute: title,
  },

  description,

  alternates: {
    canonical: `${siteUrl}/`,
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

    url: `${siteUrl}/`,

    title,

    description,

    images: [
      {
        url: `${siteUrl}${ogImage}`,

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

    images: [`${siteUrl}${ogImage}`],
  },
};

// ==========================================
// SLUG GENERATOR
// ==========================================

const slugify = (str = "") =>
  String(str)
    .toLowerCase()
    .trim()
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

// ==========================================
// FETCH DYNAMIC AMC SERVICES
// ==========================================

async function getServices() {
  try {
    const base =
      process.env.BACKEND_URL ||
      process.env.NEXT_PUBLIC_BACKEND_URL;

    if (!base) {
      throw new Error("Missing backend URL");
    }

    const res = await fetch(
      `${base.replace(/\/+$/, "")}/services`,
      {
        cache: "no-store",

        headers: {
          Accept: "application/json",
        },
      }
    );

    if (!res.ok) {
      throw new Error(
        `Services API HTTP ${res.status}`
      );
    }

    const json = await res.json();

    const raw =
      [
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
            : item?.amc_type ||
              item?.amcType ||
              item?.name ||
              item?.title ||
              "";

        const slug =
          item?.slug || slugify(title);

        const image =
          item?.serviceImage ||
          item?.service_image ||
          item?.image ||
          "";

        return {
          id: slug,

          slug,

          href: `/services/${slug}`,

          number: String(index + 1).padStart(
            2,
            "0"
          ),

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
      .filter(
        (service) =>
          service.title && service.slug
      );

    return {
      services: mapped,
      error: null,
    };

  } catch (error) {
    console.error(
      "Homepage services fetch failed:",
      error
    );

    return {
      services: [],
      error: "Unable to load AMC services",
    };
  }
}

// ==========================================
// HOMEPAGE STRUCTURED DATA
// ==========================================

function getHomepageSchema(services) {
  return {
    "@context": "https://schema.org",

    "@graph": [
      {
        "@type": "WebPage",

        "@id": `${siteUrl}/#webpage`,

        url: `${siteUrl}/`,

        name: title,

        description,

        isPartOf: {
          "@id": `${siteUrl}/#website`,
        },

        about: {
          "@id": `${siteUrl}/#organization`,
        },

        publisher: {
          "@id": `${siteUrl}/#organization`,
        },

        primaryImageOfPage: {
          "@type": "ImageObject",

          url: `${siteUrl}${ogImage}`,

          width: 1200,

          height: 630,
        },

        inLanguage: "en-IN",
      },

      ...(services.length
        ? [
            {
              "@type": "ItemList",

              "@id": `${siteUrl}/#services`,

              name: "Annual Maintenance Contract Services",

              numberOfItems: services.length,

              itemListElement: services.map(
                (service, index) => ({
                  "@type": "ListItem",

                  position: index + 1,

                  name: service.title,

                  url: new URL(
                    service.href,
                    siteUrl
                  ).href,
                })
              ),
            },
          ]
        : []),
    ],
  };
}

// ==========================================
// HOMEPAGE COMPONENT
// ==========================================

export default async function Page() {
  const { services, error } =
    await getServices();

  const homepageSchema =
    getHomepageSchema(services);

  return (
    <>
      {/* HOMEPAGE SEO STRUCTURED DATA */}

      <script
        id="amc-homepage-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            homepageSchema
          ).replace(/</g, "\\u003c"),
        }}
      />

      <HomeClient
        initialServices={services}
        servicesError={error}
      />
    </>
  );
}