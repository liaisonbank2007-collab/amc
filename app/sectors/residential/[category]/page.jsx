import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import "./Residentialcategory.scss";

const siteUrl = "https://amc.liaisonbank.com";
const companyName = "AMC Services Private Limited";
const residentialUrl = `${siteUrl}/sectors/residential`;
const heroImage = `${siteUrl}/images/sectors/residential-hero.jpg`;
const heroImageAlt = "Residential apartment society maintenance and property care";
const imageWidth = 1200;
const imageHeight = 630;

/* =========================================================
   RESIDENTIAL CATEGORY DATA — SEO-RICH
   ========================================================= */

const residentialCategories = [
  {
    name: "Individual Houses & Apartments",
    categorySlug: "individual-houses-apartments",
    shortName: "Individual Homes",
    tagline: "Household-level maintenance planned around essential systems.",
    h1: "AMC Services for Individual Houses & Apartments",
    intro:
      "Individual houses and apartments depend on a small set of essential systems — electrical wiring, water storage, fire extinguishers and household pest control. When these are looked after only after a problem appears, maintenance becomes reactive, expensive and disruptive. A planned residential AMC gives homeowners in Mumbai a predictable schedule for electrical inspections, water tank cleaning, pest control and fire extinguisher servicing, so everyday living stays comfortable and safe.",
    idealFor:
      "Individual houses, apartments, privately owned homes, duplexes and independent residential units.",
    services: [
      "Electrical inspections and maintenance support",
      "Pest control for kitchens and storage areas",
      "Water tank cleaning (overhead & underground)",
      "Fire extinguisher inspection and refilling",
      "Applicable licensing assistance",
      "Scheduled maintenance planning",
    ],
    challenges: [
      {
        title: "Unplanned electrical faults",
        text: "Wiring, sockets and distribution boards in older homes need periodic inspection to avoid overloads and short circuits.",
      },
      {
        title: "Water tank hygiene",
        text: "Overhead and underground tanks accumulate sediment and bacteria if not cleaned on a fixed schedule.",
      },
      {
        title: "Kitchen and storage pests",
        text: "Cockroaches, rodents and ants in kitchens and storage areas are best managed preventively, not reactively.",
      },
      {
        title: "Fire extinguisher readiness",
        text: "Household extinguishers need refilling and inspection to remain usable in an emergency.",
      },
    ],
    benefits: [
      "One coordinated partner for all household maintenance",
      "Fixed schedule for tank cleaning and pest control",
      "Electrical inspections reduce sudden failures",
      "Fire extinguishers stay serviced and usable",
      "Applicable licensing assistance included",
    ],
    seoTitle:
      "Individual House & Apartment AMC Services in Mumbai | AMC Services Private Limited",
    seoDescription:
      "Residential AMC services for individual houses and apartments in Mumbai and Navi Mumbai. Electrical inspections, pest control, water tank cleaning, fire extinguisher refilling and licensing support on a fixed schedule.",
    keywords: [
      "Individual house AMC Mumbai",
      "Apartment AMC services",
      "Home maintenance AMC",
      "Water tank cleaning for apartments",
      "Pest control AMC for homes",
      "Fire extinguisher refilling for homes",
    ],
  },
  {
    name: "Housing Societies & Residential Associations",
    categorySlug: "housing-societies",
    shortName: "Housing Societies",
    tagline: "Organised maintenance of shared facilities and common areas.",
    h1: "AMC Services for Housing Societies & Residential Associations",
    intro:
      "Housing societies manage shared infrastructure used by every resident — common lighting, water tanks, fire safety equipment and common-area pest control. Committees usually juggle multiple vendors, which makes tracking schedules and compliance difficult. A structured AMC consolidates common-area pest control, society water tank cleaning, electrical audits and fire safety maintenance into one coordinated plan, giving committees and property managers a single point of contact and a predictable maintenance calendar.",
    idealFor:
      "Housing societies, residential associations, management committees and appointed property managers.",
    services: [
      "Common-area pest control",
      "Society water tank cleaning",
      "Electrical audit and maintenance",
      "Fire safety equipment maintenance",
      "Applicable documentation support",
      "Scheduled service coordination",
    ],
    challenges: [
      {
        title: "Multiple vendors, no coordination",
        text: "Separate pest control, electrical and fire safety vendors make scheduling and follow-up difficult for committees.",
      },
      {
        title: "Common-area pest issues",
        text: "Corridors, staircases, parking and garbage areas need recurring pest management across the entire society.",
      },
      {
        title: "Society water tank cleaning",
        text: "Large shared tanks require documented, periodic cleaning to meet hygiene expectations of residents.",
      },
      {
        title: "Fire safety compliance",
        text: "Common-area extinguishers and fire equipment must be inspected and refilled on schedule.",
      },
    ],
    benefits: [
      "Single vendor for all common-area maintenance",
      "Documented schedules for committee reporting",
      "Society-wide pest control coverage",
      "Scheduled water tank cleaning for shared storage",
      "Fire safety equipment kept inspection-ready",
    ],
    seoTitle: "Housing Society AMC Services in Mumbai | AMC Services Private Limited",
    seoDescription:
      "AMC services for housing societies and residential associations in Mumbai and Navi Mumbai. Common-area pest control, society water tank cleaning, electrical audits, fire safety maintenance and documentation support.",
    keywords: [
      "Housing society AMC Mumbai",
      "Society maintenance AMC",
      "Common area pest control",
      "Society water tank cleaning",
      "Society fire safety AMC",
      "Residential association maintenance",
    ],
  },
  {
    name: "High-Rise Buildings & Towers",
    categorySlug: "high-rise-buildings",
    shortName: "High-Rise Buildings",
    tagline: "Planned maintenance for multi-storey residential towers.",
    h1: "AMC Services for High-Rise Buildings & Residential Towers",
    intro:
      "High-rise residential towers run on shared electrical infrastructure, large water storage systems and fire safety equipment that serve hundreds of residents. Downtime in any of these systems is felt across the entire building. A preventive AMC brings shared electrical maintenance, fire safety inspection, water storage cleaning and common-area pest management into one aligned maintenance schedule built around the tower's scale, occupancy and compliance needs.",
    idealFor:
      "Multi-storey residential towers, high-rise apartments and vertical residential developments.",
    services: [
      "Shared electrical infrastructure maintenance",
      "Fire safety equipment inspection",
      "Water storage and tank cleaning",
      "Common-area pest management",
      "Applicable compliance documentation",
      "Preventive maintenance coordination",
    ],
    challenges: [
      {
        title: "Shared electrical load",
        text: "Lift rooms, common lighting and distribution boards carry heavy shared load and need regular inspection.",
      },
      {
        title: "Large water storage",
        text: "Multi-floor overhead and underground tanks need documented cleaning cycles to maintain water quality.",
      },
      {
        title: "Fire safety for many residents",
        text: "High-occupancy towers require working extinguishers, hydrants and alarms across every floor.",
      },
      {
        title: "Common-area pest pressure",
        text: "Ducts, garbage chutes and parking levels create recurring pest risks that need scheduled treatment.",
      },
    ],
    benefits: [
      "Preventive schedule built for tower scale",
      "Shared electrical infrastructure kept reliable",
      "Documented water tank cleaning across floors",
      "Fire safety equipment inspection-ready",
      "Compliance documentation support included",
    ],
    seoTitle: "High-Rise Building AMC Services in Mumbai | AMC Services Private Limited",
    seoDescription:
      "High-rise residential AMC services in Mumbai and Navi Mumbai. Shared electrical infrastructure maintenance, fire safety inspection, water tank cleaning, common-area pest management and compliance documentation.",
    keywords: [
      "High rise building AMC Mumbai",
      "Residential tower maintenance",
      "High rise electrical AMC",
      "Tower fire safety maintenance",
      "High rise water tank cleaning",
      "Vertical residential AMC",
    ],
  },
  {
    name: "Gated Communities & Townships",
    categorySlug: "gated-communities-townships",
    shortName: "Gated Communities",
    tagline: "Coordinated maintenance for larger residential developments.",
    h1: "AMC Services for Gated Communities & Residential Townships",
    intro:
      "Gated communities and townships combine multiple buildings, amenities, clubhouses and shared infrastructure across a large area. Maintenance here is a coordination challenge — electrical systems, fire safety equipment, pest management and water storage all sit across separate blocks. An integrated AMC coordinates maintenance across the entire development, so every building and amenity is serviced on one aligned schedule without gaps or overlaps.",
    idealFor:
      "Gated communities, residential townships, integrated developments and managed residential estates.",
    services: [
      "Multi-building electrical maintenance",
      "Common amenity pest control",
      "Fire safety equipment coordination",
      "Water tank cleaning across buildings",
      "Applicable licensing support",
      "Integrated maintenance planning",
    ],
    challenges: [
      {
        title: "Multi-building coordination",
        text: "Electrical and fire safety systems span several towers, clubhouses and amenity blocks that must stay in sync.",
      },
      {
        title: "Amenity pest control",
        text: "Clubhouses, pools, gardens and common halls need recurring pest management across the whole township.",
      },
      {
        title: "Distributed water storage",
        text: "Multiple tank clusters across buildings require documented cleaning cycles to avoid inconsistencies.",
      },
      {
        title: "Integrated maintenance planning",
        text: "Township-scale maintenance needs a single calendar rather than multiple scattered vendor schedules.",
      },
    ],
    benefits: [
      "One plan covering every building and amenity",
      "Aligned schedules across the township",
      "Multi-building electrical and fire safety coordination",
      "Amenity pest control on a unified calendar",
      "Licensing and documentation support included",
    ],
    seoTitle:
      "Gated Community & Township AMC Services in Mumbai | AMC Services Private Limited",
    seoDescription:
      "Integrated AMC services for gated communities and townships in Mumbai and Navi Mumbai. Multi-building electrical maintenance, fire safety coordination, pest control and water tank cleaning across the development.",
    keywords: [
      "Gated community AMC Mumbai",
      "Township maintenance services",
      "Multi building AMC",
      "Township pest control",
      "Community fire safety AMC",
      "Integrated residential maintenance",
    ],
  },
  {
    name: "Villas & Bungalows",
    categorySlug: "villas-bungalows",
    shortName: "Villas & Bungalows",
    tagline: "Premium maintenance for independent and luxury residences.",
    h1: "AMC Services for Villas, Bungalows & Luxury Residences",
    intro:
      "Villas and bungalows have broader maintenance surfaces than compact apartments — private gardens, outdoor pest exposure, dedicated electrical systems and independent water storage. Premium residences demand consistent upkeep, not emergency fixes. A tailored AMC keeps villas and bungalows serviced throughout the year with scheduled electrical inspections, fire extinguisher maintenance, indoor and outdoor pest control and underground tank cleaning.",
    idealFor:
      "Villas, bungalows, premium residences, row houses and independent luxury homes.",
    services: [
      "Electrical inspections and audits",
      "Fire extinguisher maintenance",
      "Pest control for indoor and outdoor spaces",
      "Overhead and underground tank cleaning",
      "Applicable documentation assistance",
      "Scheduled preventive maintenance",
    ],
    challenges: [
      {
        title: "Indoor and outdoor pest exposure",
        text: "Gardens, decks and outdoor spaces create pest entry points that need scheduled treatment, not one-off visits.",
      },
      {
        title: "Dedicated electrical systems",
        text: "Private panels, outdoor lighting and large appliances need periodic electrical audits to stay safe.",
      },
      {
        title: "Underground water storage",
        text: "Independent overhead and underground tanks require documented cleaning cycles to maintain quality.",
      },
      {
        title: "Fire extinguisher upkeep",
        text: "Household extinguishers must be inspected and refilled to remain usable and compliant.",
      },
    ],
    benefits: [
      "Premium maintenance schedule for large residences",
      "Indoor and outdoor pest control coverage",
      "Electrical audits tailored to villa systems",
      "Documented tank cleaning for private storage",
      "Fire extinguisher servicing included",
    ],
    seoTitle: "Villa & Bungalow AMC Services in Mumbai | AMC Services Private Limited",
    seoDescription:
      "Premium residential AMC services for villas and bungalows in Mumbai and Navi Mumbai. Electrical audits, fire extinguisher maintenance, indoor and outdoor pest control and overhead and underground tank cleaning.",
    keywords: [
      "Villa AMC Mumbai",
      "Bungalow maintenance services",
      "Luxury home AMC",
      "Villa pest control",
      "Bungalow electrical audit",
      "Premium residential AMC",
    ],
  },
  {
    name: "Residential Complexes",
    categorySlug: "residential-complexes",
    shortName: "Residential Complexes",
    tagline: "Maintenance across multi-building residential developments.",
    h1: "AMC Services for Multi-Building Residential Complexes",
    intro:
      "Residential complexes share amenities and infrastructure across several buildings — common fire safety systems, shared electrical boards, common-area pest zones and society water tanks. When each building is managed independently, maintenance becomes inconsistent. An AMC coordinates common-area fire safety, electrical maintenance, pest control and water tank cleaning so shared facilities stay safe and functional for every resident across the complex.",
    idealFor:
      "Multi-building residential complexes, shared amenities and infrastructure used by multiple residents.",
    services: [
      "Common-area fire safety maintenance",
      "Electrical inspection and maintenance",
      "Pest control for shared spaces",
      "Society water tank cleaning",
      "Applicable licensing support",
      "Scheduled facility maintenance",
    ],
    challenges: [
      {
        title: "Inconsistent building maintenance",
        text: "Different buildings in the same complex can drift into different maintenance standards without a unified plan.",
      },
      {
        title: "Shared fire safety systems",
        text: "Common-area extinguishers and fire equipment must be inspected consistently across all buildings.",
      },
      {
        title: "Shared amenity pest zones",
        text: "Parking, corridors and community halls need recurring pest management across the complex.",
      },
      {
        title: "Society water tank cleaning",
        text: "Shared water storage needs a documented cleaning schedule that covers every building.",
      },
    ],
    benefits: [
      "Uniform maintenance across all buildings",
      "Common-area fire safety maintained consistently",
      "Pest control across shared spaces",
      "Documented water tank cleaning",
      "Single point of coordination for the complex",
    ],
    seoTitle: "Residential Complex AMC Services in Mumbai | AMC Services Private Limited",
    seoDescription:
      "AMC services for multi-building residential complexes in Mumbai and Navi Mumbai. Common-area fire safety, electrical inspection and maintenance, pest control for shared spaces and society water tank cleaning.",
    keywords: [
      "Residential complex AMC Mumbai",
      "Multi building residential maintenance",
      "Complex fire safety AMC",
      "Shared space pest control",
      "Society tank cleaning",
      "Residential facility maintenance",
    ],
  },
  {
    name: "Property Management Companies",
    categorySlug: "property-management-companies",
    shortName: "Property Management",
    tagline: "Coordinated maintenance across managed residential portfolios.",
    h1: "AMC Services for Property Management Companies",
    intro:
      "Property management companies handle maintenance across many residential sites simultaneously. Coordinating separate vendors for each property makes reporting, scheduling and quality control difficult. An AMC provides a single coordination partner for electrical and fire safety maintenance, pest control, water tank cleaning schedules and reporting across the entire managed portfolio — giving property managers consistent service delivery across every site.",
    idealFor:
      "Property management organisations, facility managers, residential portfolio managers and multi-location operators.",
    services: [
      "Multi-property service coordination",
      "Electrical and fire safety maintenance",
      "Pest control across managed sites",
      "Water tank cleaning schedules",
      "Applicable licensing assistance",
      "Reporting and follow-up support",
    ],
    challenges: [
      {
        title: "Multi-property coordination",
        text: "Managing dozens of sites means maintenance schedules, vendors and reports need a single source of truth.",
      },
      {
        title: "Consistent service quality",
        text: "Different sites can receive different quality of service without one coordinated vendor approach.",
      },
      {
        title: "Reporting and follow-up",
        text: "Portfolio managers need reliable reporting and follow-up across every property they manage.",
      },
      {
        title: "Scheduled water tank and pest cycles",
        text: "Water tank cleaning and pest control across many sites need a coordinated calendar to stay consistent.",
      },
    ],
    benefits: [
      "One AMC partner across the entire portfolio",
      "Consistent service quality at every site",
      "Electrical and fire safety maintained uniformly",
      "Coordinated pest and tank cleaning schedules",
      "Reporting and follow-up support included",
    ],
    seoTitle:
      "Property Management Company AMC Services in Mumbai | AMC Services Private Limited",
    seoDescription:
      "Multi-property AMC coordination for property management companies and facility managers in Mumbai and Navi Mumbai. Electrical maintenance, fire safety, pest control, water tank cleaning and reporting across residential portfolios.",
    keywords: [
      "Property management AMC Mumbai",
      "Facility management AMC",
      "Multi property maintenance",
      "Residential portfolio AMC",
      "Facility manager support",
      "Multi location residential maintenance",
    ],
  },
  {
    name: "Hostels, PGs & Student Accommodation",
    categorySlug: "hostels-pgs-student-accommodation",
    shortName: "Hostels & PGs",
    tagline: "Planned maintenance for shared living facilities.",
    h1: "AMC Services for Hostels, PGs & Student Accommodation",
    intro:
      "Hostels, PGs and student accommodation have high occupancy and heavy usage of shared rooms, bathrooms, common kitchens and water storage. Pests spread faster, electrical load is constant and water tank hygiene is critical for resident health. A scheduled AMC plans pest control, electrical inspections, water tank cleaning and fire extinguisher maintenance around the facility's usage pattern so shared living stays safe and comfortable.",
    idealFor:
      "Hostels, paying guest accommodations, student residences, shared living facilities and co-living spaces.",
    services: [
      "Pest control for rooms and common areas",
      "Electrical inspection and maintenance",
      "Water tank cleaning",
      "Fire extinguisher maintenance",
      "Applicable licensing support",
      "Scheduled cleaning and maintenance",
    ],
    challenges: [
      {
        title: "High-occupancy pest risk",
        text: "Shared rooms, bathrooms and kitchens accelerate pest spread without scheduled treatment.",
      },
      {
        title: "Constant electrical load",
        text: "Chargers, appliances and shared room usage create continuous load needing periodic inspection.",
      },
      {
        title: "Shared water tank hygiene",
        text: "Frequent usage of common tanks requires more regular cleaning cycles for resident health.",
      },
      {
        title: "Fire extinguisher readiness",
        text: "Shared living facilities must keep fire extinguishers serviced and accessible at all times.",
      },
    ],
    benefits: [
      "Pest control scheduled around occupancy patterns",
      "Electrical inspections for shared load",
      "Frequent water tank cleaning for health",
      "Fire extinguishers kept inspection-ready",
      "Scheduled cleaning and maintenance included",
    ],
    seoTitle: "Hostel & PG AMC Services in Mumbai | AMC Services Private Limited",
    seoDescription:
      "AMC services for hostels, PGs and student accommodation in Mumbai and Navi Mumbai. Pest control for rooms and common areas, electrical inspection, water tank cleaning and fire extinguisher maintenance.",
    keywords: [
      "Hostel AMC Mumbai",
      "PG maintenance services",
      "Student accommodation AMC",
      "Hostel pest control",
      "PG water tank cleaning",
      "Co-living maintenance AMC",
    ],
  },
];

/* =========================================================
   HELPERS
   ========================================================= */

const legacyCategorySlug = "gated-communities";
const canonicalCategorySlug = "gated-communities-townships";

const getCategory = (slug) =>
  residentialCategories.find(
    (c) => c.categorySlug ===
      (slug === legacyCategorySlug ? canonicalCategorySlug : slug)
  );

const buildFaqs = (category) => {
  const serviceList = category.services
    .slice(0, 3)
    .map((s) => s.toLowerCase())
    .join(", ");

  return [
    {
      question: `What are ${category.name.toLowerCase()} AMC services?`,
      answer: `${category.name} AMC services are annual maintenance contract solutions planned around the maintenance requirements of this property type. Depending on the agreed scope, services may include ${serviceList} and other applicable maintenance activities covered under the AMC.`,
    },
    {
      question: `Which properties are covered under ${category.name.toLowerCase()} AMC?`,
      answer: `This category is ideal for ${category.idealFor.replace(
        /\.$/,
        ""
      )}. The final AMC scope is discussed according to the specific property, infrastructure and maintenance frequency.`,
    },
    {
      question: `Can the AMC scope be customised for ${category.name.toLowerCase()}?`,
      answer:
        "Yes. The AMC scope can be customised according to the property size, number of units, infrastructure, selected services and maintenance frequency. You can choose the maintenance activities that best fit your requirement.",
    },
    {
      question: `What maintenance challenges does ${category.name.toLowerCase()} AMC solve?`,
      answer: `Key challenges include ${category.challenges
        .slice(0, 3)
        .map((c) => c.title.toLowerCase())
        .join(", ")}. A scheduled AMC plan addresses these through preventive maintenance so they are managed before they escalate.`,
    },
    {
      question: `How is AMC pricing calculated for ${category.name.toLowerCase()}?`,
      answer:
        "Pricing depends on property size, location, number of units or buildings, infrastructure, selected services, service frequency and the agreed scope of work. Share your property details with our team to receive a suitable AMC proposal.",
    },
    {
      question: "How can I request an AMC quotation?",
      answer:
        "Contact AMC Services Private Limited with your property type, location, approximate area or number of units and the services you require. Our team will review your requirements and guide you toward a suitable AMC proposal.",
    },
  ];
};

/* =========================================================
   STATIC PARAMS + METADATA
   ========================================================= */

export function generateStaticParams() {
  return [
    ...residentialCategories.map((c) => ({ category: c.categorySlug })),
    { category: legacyCategorySlug },
  ];
}

// Each known category is prerendered with its own metadata.
export const dynamicParams = false;

function getCategorySeo(category) {
  const url = `${residentialUrl}/${category.categorySlug}`;
  return {
    url,
    title: category.seoTitle,
    description: category.seoDescription,
    image: heroImage,
    imageAlt: heroImageAlt,
  };
}

export async function generateMetadata({ params }) {
  const { category: slug } = await params;
  const category = getCategory(slug);

  if (!category) {
    return {
      title: { absolute: `Residential Category Not Found | ${companyName}` },
      robots: { index: false, follow: false },
    };
  }

  const { url, title, description, image, imageAlt } = getCategorySeo(category);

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
      images: [{
        url: image,
        width: imageWidth,
        height: imageHeight,
        type: "image/jpeg",
        alt: imageAlt,
      }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image, alt: imageAlt }],
    },
  };
}

// ==========================================
// CATEGORY-SPECIFIC STRUCTURED DATA
// ==========================================

function getCategorySchema(category, faqs) {
  const { url, title, description, image, imageAlt } = getCategorySeo(category);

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
        about: { "@id": `${url}#service` },
        mainEntity: { "@id": `${url}#service` },
        primaryImageOfPage: { "@id": `${url}#primaryimage` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "ImageObject",
        "@id": `${url}#primaryimage`,
        url: image,
        contentUrl: image,
        width: imageWidth,
        height: imageHeight,
        encodingFormat: "image/jpeg",
        caption: imageAlt,
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `${category.name} AMC Services`,
        serviceType: "Residential Annual Maintenance Contract",
        description,
        url,
        provider: { "@id": `${siteUrl}/#organization` },
        areaServed: [
          { "@type": "City", name: "Mumbai" },
          { "@type": "City", name: "Navi Mumbai" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${category.name} AMC Coverage`,
          itemListElement: category.services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service,
              provider: { "@id": `${siteUrl}/#organization` },
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Sectors", item: `${siteUrl}/sectors` },
          { "@type": "ListItem", position: 3, name: "Residential", item: residentialUrl },
          { "@type": "ListItem", position: 4, name: category.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };
}

/* =========================================================
   PAGE
   ========================================================= */

export default async function ResidentialCategoryPage({ params }) {
  const { category: slug } = await params;
  if (slug === legacyCategorySlug) {
    permanentRedirect(`${residentialUrl}/${canonicalCategorySlug}`);
  }
  const category = getCategory(slug);

  if (!category) notFound();

  const faqs = buildFaqs(category);

  const schema = getCategorySchema(category, faqs);

  const nameParts = category.name.split(" & ");
  const heroLine1 = nameParts.length > 1 ? `${nameParts[0]} &` : nameParts[0];
  const heroLine2 = nameParts.length > 1
    ? `${nameParts.slice(1).join(" & ")} AMC Services`
    : "AMC Services";

  return (
    <div className="resDetailPage">
      <script
        id="amc-residential-category-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />

      {/* ============ HERO ============ */}
      <section className="rdHero">
        <div className="rdHeroBg" />
        <div className="rdHeroInner">
          <nav className="rdBreadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/sectors">Sectors</Link>
            <span>/</span>
            <Link href="/sectors/residential">Residential</Link>
            <span>/</span>
            <span className="rdBreadcrumbCurrent">{category.shortName}</span>
          </nav>

          <div className="rdHeroGrid">
            <div className="rdHeroLeft">
              <div className="rdBadge">
                <span className="rdBadgeDot" />
                {category.name}
              </div>

              <h1 className="rdHeroTitle">
                {heroLine1}
                <br />
                <em>{heroLine2}</em>
              </h1>

              <p className="rdHeroLead">{category.tagline}</p>

              <div className="rdHeroActions">
                <Link href="/contact" className="rdBtn rdBtnPrimary">
                  Request an AMC Quote <span>↗</span>
                </Link>
                <Link href="/sectors/residential" className="rdBtn rdBtnGhost">
                  ← All Residential Categories
                </Link>
              </div>
            </div>

            <aside className="rdHeroSide">
              <div className="rdHeroSideLabel">Ideal For</div>
              <p className="rdHeroSideText">{category.idealFor}</p>
              <div className="rdHeroSideDivider" />
              <div className="rdHeroSideMeta">
                <div>
                  <strong>{category.services.length}</strong>
                  <span>Services in scope</span>
                </div>
                <div>
                  <strong>{category.challenges.length}</strong>
                  <span>Key challenges</span>
                </div>
                <div>
                  <strong>01</strong>
                  <span>Coordinated partner</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ============ INTRO ============ */}
      <section className="rdIntro">
        <div className="rdSectionHead">
          <div className="rdSectionKicker">— Overview</div>
          <h2 className="rdSectionTitle">
            {category.shortName} maintenance,
            <br />
            <em>planned properly.</em>
          </h2>
        </div>
        <div className="rdIntroBody">
          <p>{category.intro}</p>
        </div>
      </section>

      {/* ============ SERVICES INCLUDED ============ */}
      <section className="rdServices">
        <div className="rdSectionHead">
          <div className="rdSectionKicker">— Services in Scope</div>
          <h2 className="rdSectionTitle">
            What your {category.shortName.toLowerCase()} AMC
            <br />
            <em>covers.</em>
          </h2>
          <p className="rdSectionLead">
            Final coverage is confirmed based on the property and the agreed
            maintenance plan.
          </p>
        </div>

        <ul className="rdServiceList">
          {category.services.map((service, i) => (
            <li className="rdServiceItem" key={service}>
              <span className="rdServiceNum">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="rdServiceText">{service}</span>
              <span className="rdServiceCheck">✓</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ============ CHALLENGES ============ */}
      <section className="rdChallenges">
        <div className="rdSectionHead">
          <div className="rdSectionKicker">— Maintenance Challenges</div>
          <h2 className="rdSectionTitle">
            What {category.shortName.toLowerCase()}
            <br />
            <em>typically face.</em>
          </h2>
        </div>

        <div className="rdChallengeGrid">
          {category.challenges.map((c, i) => (
            <article className="rdChallengeCard" key={c.title}>
              <span className="rdChallengeNum">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ============ BENEFITS ============ */}
      <section className="rdBenefits">
        <div className="rdBenefitsGrid">
          <div className="rdBenefitsLeft">
            <div className="rdSectionKicker">— Why an AMC</div>
            <h2 className="rdSectionTitle">
              Benefits of a
              <br />
              <em>planned AMC plan.</em>
            </h2>
          </div>
          <ul className="rdBenefitsList">
            {category.benefits.map((b) => (
              <li key={b}>
                <span className="rdBenefitCheck">✓</span>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ RELATED CATEGORIES ============ */}
      <section className="rdRelated">
        <div className="rdSectionHead">
          <div className="rdSectionKicker">— Explore More</div>
          <h2 className="rdSectionTitle">
            Other residential
            <br />
            <em>categories we support.</em>
          </h2>
        </div>

        <div className="rdRelatedGrid">
          {residentialCategories
            .filter((c) => c.categorySlug !== category.categorySlug)
            .slice(0, 4)
            .map((item, i) => (
              <Link
                key={item.categorySlug}
                href={`/sectors/residential/${item.categorySlug}`}
                className="rdRelatedCard"
              >
                <span className="rdRelatedNum">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{item.name}</h3>
                <p>{item.tagline}</p>
                <span className="rdRelatedArrow">Explore ↗</span>
              </Link>
            ))}
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="rdFaq">
        <div className="rdFaqHead">
          <div className="rdSectionKicker">— Frequently Asked Questions</div>
          <h2 className="rdSectionTitle">
            {category.shortName} AMC
            <br />
            <em>questions answered.</em>
          </h2>
        </div>

        <div className="rdFaqList">
          {faqs.map((faq, i) => (
            <details className="rdFaqItem" key={faq.question}>
              <summary>
                <span className="rdFaqNum">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="rdFaqQ">{faq.question}</span>
                <span className="rdFaqToggle" aria-hidden="true" />
              </summary>
              <div className="rdFaqAnswer">
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="rdCta">
        <div className="rdCtaInner">
          <div className="rdCtaKicker">— Let's Plan Your AMC</div>
          <h2>
            Get an AMC quote for
            <br />
            <em>your {category.shortName.toLowerCase()}.</em>
          </h2>
          <p>
            Share your property type, location and required services — our team
            will guide you toward a suitable {category.name.toLowerCase()} AMC
            proposal.
          </p>
          <div className="rdCtaActions">
            <Link href="/contact" className="rdBtn rdBtnLight">
              Request a Quote <span>↗</span>
            </Link>
            <Link
              href="/sectors/residential"
              className="rdBtn rdBtnOutlineLight"
            >
              View All Categories
            </Link>
          </div>
        </div>
        <div className="rdCtaOrb" />
      </section>
    </div>
  );
}