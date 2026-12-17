import Link from "next/link";
import "./residential.scss";

// ==========================================
// RESIDENTIAL SECTOR SEO
// ==========================================

const siteUrl = "https://amc.liaisonbank.com";
const companyName = "AMC Services Private Limited";
const pageUrl = `${siteUrl}/sectors/residential`;
const imageUrl = `${siteUrl}/images/sectors/residential-hero.jpg`;
const imageAlt = "Residential AMC services for apartments and housing societies by AMC Services Private Limited";
const title = "Residential AMC Services in Mumbai | AMC Services Private Limited";
const description = "AMC Services Private Limited provides residential annual maintenance contracts for homes, apartments, housing societies and villas in Mumbai and Navi Mumbai, including fire safety, electrical maintenance, pest control and water tank cleaning.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: pageUrl },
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
    url: pageUrl,
    title,
    description,
    images: [{
      url: imageUrl,
      type: "image/jpeg",
      alt: imageAlt,
    }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: imageUrl, alt: imageAlt }],
  },
};

const stats = [
  { value: "08", label: "Property Categories" },
  { value: "05", label: "AMC Service Verticals" },
  { value: "05", label: "Step Process" },
  { value: "01", label: "Partner" },
];

const residentialCategories = [
  {
    name: "Individual Houses & Apartments",
    slug: "/sectors/residential/individual-houses-apartments",
    tagline: "Household-level maintenance planned around essential systems.",
    services: [
      "Electrical inspections and maintenance support",
      "Pest control for kitchens and storage areas",
      "Water tank cleaning (overhead & underground)",
      "Fire extinguisher inspection and refilling",
      "Applicable licensing assistance",
      "Scheduled maintenance planning",
    ],
    idealFor:
      "Individual houses, apartments, privately owned homes, duplexes and independent residential units.",
  },
  {
    name: "Housing Societies & Residential Associations",
    slug: "/sectors/residential/housing-societies",
    tagline: "Organised maintenance of shared facilities and common areas.",
    services: [
      "Common-area pest control",
      "Society water tank cleaning",
      "Electrical audit and maintenance",
      "Fire safety equipment maintenance",
      "Applicable documentation support",
      "Scheduled service coordination",
    ],
    idealFor:
      "Housing societies, residential associations, management committees and appointed property managers.",
  },
  {
    name: "High-Rise Buildings & Towers",
    slug: "/sectors/residential/high-rise-buildings",
    tagline: "Planned maintenance for multi-storey residential towers.",
    services: [
      "Shared electrical infrastructure maintenance",
      "Fire safety equipment inspection",
      "Water storage and tank cleaning",
      "Common-area pest management",
      "Applicable compliance documentation",
      "Preventive maintenance coordination",
    ],
    idealFor:
      "Multi-storey residential towers, high-rise apartments and vertical residential developments.",
  },
  {
    name: "Gated Communities & Townships",
    slug: "/sectors/residential/gated-communities-townships",
    tagline: "Coordinated maintenance for larger residential developments.",
    services: [
      "Multi-building electrical maintenance",
      "Common amenity pest control",
      "Fire safety equipment coordination",
      "Water tank cleaning across buildings",
      "Applicable licensing support",
      "Integrated maintenance planning",
    ],
    idealFor:
      "Gated communities, residential townships, integrated developments and managed residential estates.",
  },
  {
    name: "Villas & Bungalows",
    slug: "/sectors/residential/villas-bungalows",
    tagline: "Premium maintenance for independent and luxury residences.",
    services: [
      "Electrical inspections and audits",
      "Fire extinguisher maintenance",
      "Pest control for indoor and outdoor spaces",
      "Overhead and underground tank cleaning",
      "Applicable documentation assistance",
      "Scheduled preventive maintenance",
    ],
    idealFor:
      "Villas, bungalows, premium residences, row houses and independent luxury homes.",
  },
  {
    name: "Residential Complexes",
    slug: "/sectors/residential/residential-complexes",
    tagline: "Maintenance across multi-building residential developments.",
    services: [
      "Common-area fire safety maintenance",
      "Electrical inspection and maintenance",
      "Pest control for shared spaces",
      "Society water tank cleaning",
      "Applicable licensing support",
      "Scheduled facility maintenance",
    ],
    idealFor:
      "Multi-building residential complexes, shared amenities and infrastructure used by multiple residents.",
  },
  {
    name: "Property Management Companies",
    slug: "/sectors/residential/property-management-companies",
    tagline: "Coordinated maintenance across managed residential portfolios.",
    services: [
      "Multi-property service coordination",
      "Electrical and fire safety maintenance",
      "Pest control across managed sites",
      "Water tank cleaning schedules",
      "Applicable licensing assistance",
      "Reporting and follow-up support",
    ],
    idealFor:
      "Property management organisations, facility managers, residential portfolio managers and multi-location operators.",
  },
  {
    name: "Hostels, PGs & Student Accommodation",
    slug: "/sectors/residential/hostels-pgs-student-accommodation",
    tagline: "Planned maintenance for shared living facilities.",
    services: [
      "Pest control for rooms and common areas",
      "Electrical inspection and maintenance",
      "Water tank cleaning",
      "Fire extinguisher maintenance",
      "Applicable licensing support",
      "Scheduled cleaning and maintenance",
    ],
    idealFor:
      "Hostels, paying guest accommodations, student residences, shared living facilities and co-living spaces.",
  },
];

const serviceSolutions = [
  {
    number: "01",
    title: "Fire & Safety AMC",
    description:
      "Scheduled inspection, refilling and maintenance for residential fire safety equipment.",
    items: [
      "Fire extinguisher refilling",
      "Equipment inspection",
      "Fire audit support",
      "Fire safety documentation",
    ],
    link: "/services/fire-extinguisher-refilling",
    linkLabel: "Explore Fire & Safety AMC",
  },
  {
    number: "02",
    title: "Electrical AMC",
    description:
      "Planned inspections, audits and maintenance for residential electrical infrastructure.",
    items: [
      "Electrical audits",
      "Routine inspections",
      "Advanced inspections",
      "Preventive maintenance",
    ],
    link: "/services/electrical-audit",
    linkLabel: "Explore Electrical AMC",
  },
  {
    number: "03",
    title: "Residential Pest Control AMC",
    description:
      "Planned pest control for household and shared residential spaces.",
    items: [
      "Cockroach control",
      "Rodent control",
      "Termite treatment",
      "Bed bug treatment",
      "Ant and spider control",
    ],
    link: "/services/pest-control",
    linkLabel: "Explore Pest Control AMC",
  },
  {
    number: "04",
    title: "Water Tank Cleaning AMC",
    description:
      "Scheduled cleaning for residential overhead and underground water storage.",
    items: [
      "Overhead tank cleaning",
      "Underground tank cleaning",
      "Society tank cleaning",
      "Scheduled cleaning",
    ],
    link: "/services/water-tank-cleaning",
    linkLabel: "Explore Water Tank Cleaning",
  },
  {
    number: "05",
    title: "Licensing & Renewal Support",
    description:
      "Assistance with applicable licensing, renewals and documentation.",
    items: [
      "Applicable licence assistance",
      "Renewal coordination",
      "Documentation support",
    ],
    link: "/services/license-renewal-assistance",
    linkLabel: "Explore Licensing Support",
  },
];

const whyChooseUs = [
  {
    title: "Preventive Maintenance",
    description:
      "Plan recurring service activities to identify potential maintenance requirements before they develop into larger issues.",
  },
  {
    title: "Better-Managed Common Facilities",
    description:
      "Support maintenance requirements for shared residential infrastructure, common areas, water storage and essential systems.",
  },
  {
    title: "Safety-Focused Maintenance",
    description:
      "Give appropriate attention to fire safety equipment, electrical inspections and other essential property requirements.",
  },
  {
    title: "Coordinated Service Support",
    description:
      "Bring multiple maintenance requirements together through one service coordination approach.",
  },
  {
    title: "Scheduled Maintenance Activities",
    description:
      "Organise recurring services according to the property type, occupancy and agreed maintenance frequency.",
  },
  {
    title: "Dedicated Support",
    description:
      "Get assistance with maintenance coordination, service updates and ongoing requirements.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Understand Your Property",
    description:
      "We understand the type of residential property, number of units, shared facilities and maintenance requirements.",
  },
  {
    number: "02",
    title: "Site Assessment",
    description:
      "We review relevant areas and identify the maintenance services required for your property.",
  },
  {
    number: "03",
    title: "AMC Planning",
    description:
      "We prepare a suitable service plan based on selected maintenance activities and required frequency.",
  },
  {
    number: "04",
    title: "Scheduled Maintenance",
    description:
      "Agreed services are coordinated according to the approved maintenance schedule.",
  },
  {
    number: "05",
    title: "Reports & Ongoing Support",
    description:
      "Receive service updates and maintenance coordination support according to the agreed scope.",
  },
];

const maintenanceChallenges = [
  {
    title: "Pest Activity",
    description:
      "Residential kitchens, drainage areas, storage spaces and common areas may require preventive pest management.",
  },
  {
    title: "Water Storage Hygiene",
    description:
      "Overhead and underground water tanks require appropriate periodic cleaning and hygiene maintenance.",
  },
  {
    title: "Electrical Maintenance",
    description:
      "Shared electrical panels and residential infrastructure require suitable inspection and maintenance.",
  },
  {
    title: "Fire Safety Equipment",
    description:
      "Fire extinguishers and applicable fire safety equipment require appropriate inspection and servicing.",
  },
  {
    title: "Common Facility Maintenance",
    description:
      "Shared spaces and amenities need recurring maintenance attention to remain safe and functional.",
  },
  {
    title: "Property Management Coordination",
    description:
      "Larger societies and residential complexes need organised maintenance scheduling across multiple areas.",
  },
];

const faqs = [
  {
    question: "What are residential AMC services?",
    answer:
      "Residential AMC services are annual maintenance contract solutions designed to help maintain residential properties and their essential facilities. Depending on the agreement, services may include fire safety maintenance, electrical audits, pest control, water tank cleaning and applicable licensing assistance.",
  },
  {
    question: "Which residential properties can take AMC services?",
    answer:
      "AMC services can be discussed for individual houses, apartments, housing societies, high-rise buildings, gated communities, townships, villas, bungalows, residential complexes, hostels and paying guest accommodations.",
  },
  {
    question: "Do you provide AMC services for housing societies?",
    answer:
      "Yes. Housing societies can discuss maintenance requirements for shared facilities, water storage tanks, fire safety equipment, electrical infrastructure and pest management.",
  },
  {
    question: "Can residential AMC services be customised?",
    answer:
      "Yes. The AMC scope can be discussed according to the property type, number of units, infrastructure, selected services and maintenance frequency.",
  },
  {
    question: "Does residential AMC include pest control?",
    answer:
      "Pest control can be included as a selected service depending on the property requirements and AMC agreement. Services may include cockroach, rodent, termite, bed bug and other common pest treatments.",
  },
  {
    question: "Do you provide water tank cleaning for residential societies?",
    answer:
      "Yes. Residential overhead and underground water tank cleaning requirements can be discussed for individual properties, apartments and housing societies.",
  },
  {
    question: "Can high-rise residential buildings take AMC services?",
    answer:
      "Yes. High-rise buildings and residential towers can discuss AMC support for relevant fire safety, electrical, pest management and water tank maintenance requirements.",
  },
  {
    question: "How is residential AMC pricing calculated?",
    answer:
      "Pricing depends on property size, location, number of units, infrastructure, selected services, service frequency and the agreed scope of work.",
  },
  {
    question: "How can I request a residential AMC quotation?",
    answer:
      "Contact AMC Services Private Limited with your property type, location, approximate area or number of residential units and the services you require. Our team can review your requirements and guide you towards a suitable AMC proposal.",
  },
];

// ==========================================
// RESIDENTIAL SECTOR STRUCTURED DATA
// ==========================================

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${siteUrl}/#website` },
      publisher: { "@id": `${siteUrl}/#organization` },
      about: { "@id": `${pageUrl}#service` },
      primaryImageOfPage: { "@id": `${pageUrl}#primaryimage` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: { "@id": `${pageUrl}#residential-categories` },
    },
    {
      "@type": "ImageObject",
      "@id": `${pageUrl}#primaryimage`,
      url: imageUrl,
      contentUrl: imageUrl,
      encodingFormat: "image/jpeg",
      caption: imageAlt,
    },
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: "Residential Annual Maintenance Contract Services",
      serviceType: "Residential Property Maintenance",
      url: pageUrl,
      description,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: [
        { "@type": "City", name: "Mumbai" },
        { "@type": "City", name: "Navi Mumbai" },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Sectors", item: `${siteUrl}/sectors` },
        { "@type": "ListItem", position: 3, name: "Residential", item: pageUrl },
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${pageUrl}#residential-categories`,
      name: "Residential Property Categories We Serve",
      numberOfItems: residentialCategories.length,
      itemListElement: residentialCategories.map((category, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: category.name,
        url: `${siteUrl}${category.slug}`,
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: faqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export default function ResidentialSectorPage() {
  return (
    <div className="residentialPage">
      <script
        id="amc-residential-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />

      {/* ============ HERO ============ */}
      <section className="resHero">
        <div className="resHeroBg" />
        <div className="resHeroGrain" />

        <div className="resHeroInner">
          <div className="resHeroLeft">
            <div className="resBadge">
              <span className="resBadgeDot" />
              Residential Sector · AMC Services Private Limited
            </div>

            <h1 className="resHeroTitle">
              Residential
              <br />
              <em>AMC Services</em>
            </h1>

            <p className="resHeroLead">
              Better-maintained homes. Safer residential spaces. Professional
              annual maintenance contract solutions for apartments, housing
              societies, villas and high-rise buildings.
            </p>

            <div className="resHeroActions">
              <Link href="/contact" className="resBtn resBtnPrimary">
                Request an AMC Quote <span>↗</span>
              </Link>
              <Link href="#residential-categories" className="resBtn resBtnGhost">
                Explore Residential Categories
              </Link>
            </div>

            <div className="resHeroStats">
              {stats.map((s) => (
                <div className="resHeroStat" key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="resHeroRight">
            <div className="resHeroCard">
              <div className="resHeroCardTop">
                <span className="resHeroCardLabel">LIAISON BANK</span>
                <span className="resHeroCardIndex">/ 02</span>
              </div>
              <div className="resHeroCardVisual">
                <div className="resHeroOrbit">
                  <span className="resHeroOrbitRing" />
                  <span className="resHeroOrbitRing resHeroOrbitRing--inner" />
                  <span className="resHeroOrbitDot" />
                  <strong>08</strong>
                </div>
              </div>
              <div className="resHeroCardFooter">
                <strong>Residential Categories</strong>
                <span>Maintenance for every kind of home</span>
              </div>
            </div>
            <div className="resHeroFloatTag">
              FIRE · ELECTRICAL · PEST · WATER · LICENSING
            </div>
          </div>
        </div>

        <div className="resHeroMarquee">
          <div className="resHeroMarqueeTrack">
            {[
              "Apartments",
              "Housing Societies",
              "High-Rises",
              "Gated Communities",
              "Villas",
              "Complexes",
              "Hostels",
              "PGs",
              "Townships",
              "Bungalows",
            ].map((t) => (
              <span key={t}>
                {t} <b>·</b>
              </span>
            ))}
            {[
              "Apartments",
              "Housing Societies",
              "High-Rises",
              "Gated Communities",
              "Villas",
              "Complexes",
              "Hostels",
              "PGs",
              "Townships",
              "Bungalows",
            ].map((t, i) => (
              <span key={`b-${i}`}>
                {t} <b>·</b>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============ INTRO ============ */}
      <section className="resIntro">
        <div className="resSectionHead">
          <div className="resSectionKicker">— Residential Property Maintenance</div>
          <h2 className="resSectionTitle">
            Maintaining residential properties
            <br />
            <em>with care and consistency.</em>
          </h2>
        </div>
        <div className="resIntroBody">
          <p>
            Residential properties require regular maintenance to keep living
            environments comfortable, functional and well-maintained. From
            individual houses and apartments to large housing societies and
            residential townships, every property has different infrastructure
            and maintenance requirements.
          </p>
          <p>
            Common facilities such as electrical systems, water storage tanks,
            fire safety equipment, parking areas and shared spaces need
            appropriate attention. Without planned maintenance, minor issues can
            develop into larger problems that affect residents and property
            operations.
          </p>
          <div className="resIntroList">
            <div className="resIntroItem">
              <span>01</span>One coordinated service partner
            </div>
            <div className="resIntroItem">
              <span>02</span>Scheduled preventive maintenance
            </div>
            <div className="resIntroItem">
              <span>03</span>Compliance-aware support
            </div>
          </div>
        </div>
      </section>

      {/* ============ CATEGORIES ============ */}
      <section className="resCategories" id="residential-categories">
        <div className="resSectionHead">
          <div className="resSectionKicker">— Residential Categories We Support</div>
          <h2 className="resSectionTitle">
            AMC solutions for
            <br />
            <em>every residential property.</em>
          </h2>
          <p className="resSectionLead">
            Different residential properties have different maintenance
            requirements. Explore the categories for which AMC services can be
            planned around property infrastructure, occupancy and operational
            needs.
          </p>
        </div>

        <div className="resCategoryGrid">
          {residentialCategories.map((item, i) => (
            <article className="resCategoryCard" key={item.name}>
              <div className="resCategoryCardTop">
                <span className="resCategoryIndex">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Link href={item.slug} className="resCategoryArrow" aria-label={`Discuss ${item.name}`}>
                  ↗
                </Link>
              </div>
              <h3 className="resCategoryName">{item.name}</h3>
              <p className="resCategoryTagline">{item.tagline}</p>
              <ul className="resCategoryServices">
                {item.services.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <p className="resCategoryIdeal">
                <strong>Ideal for:</strong> {item.idealFor}
              </p>
              <Link href={item.slug} className="resCategoryLink">
                Discuss This Category <span>↗</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="resServices">
        <div className="resSectionHead">
          <div className="resSectionKicker">— Our Residential AMC Services</div>
          <h2 className="resSectionTitle">
            Essential maintenance
            <br />
            <em>for residential properties.</em>
          </h2>
          <p className="resSectionLead">
            Essential maintenance services to help property owners, society
            management committees and property managers organise recurring
            maintenance requirements.
          </p>
        </div>

        <div className="resServicesGrid">
          {serviceSolutions.map((s) => (
            <article className="resServiceCard" key={s.title}>
              <div className="resServiceCardHead">
                <span className="resServiceNumber">{s.number}</span>
                <span className="resServiceArrow">↗</span>
              </div>
              <h3>{s.title}</h3>
              <p className="resServiceDesc">{s.description}</p>
              <ul className="resServiceItems">
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
              <Link href={s.link} className="resServiceLink">
                {s.linkLabel} <span>→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* ============ WHY ============ */}
      <section className="resWhy">
        <div className="resSectionHead">
          <div className="resSectionKicker">— Why AMC Services Private Limited</div>
          <h2 className="resSectionTitle">
            A planned approach to
            <br />
            <em>residential property maintenance.</em>
          </h2>
          <p className="resSectionLead">
            Residential maintenance involves more than responding to problems
            when they occur. A structured maintenance plan helps property owners
            and management committees organise essential services and maintain
            shared facilities.
          </p>
        </div>

        <div className="resWhyGrid">
          {whyChooseUs.map((w, i) => (
            <article className="resWhyCard" key={w.title}>
              <div className="resWhyNum">{String(i + 1).padStart(2, "0")}</div>
              <h3>{w.title}</h3>
              <p>{w.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ============ PROCESS ============ */}
      <section className="resProcess">
        <div className="resSectionHead">
          <div className="resSectionKicker">— How We Work</div>
          <h2 className="resSectionTitle">
            From property assessment
            <br />
            <em>to ongoing maintenance support.</em>
          </h2>
        </div>

        <div className="resProcessGrid">
          {processSteps.map((step, i) => (
            <article className="resProcessStep" key={step.number}>
              <div className="resProcessStepHead">
                <span className="resProcessNum">{step.number}</span>
                {i < processSteps.length - 1 && (
                  <span className="resProcessConnector" />
                )}
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ============ CHALLENGES ============ */}
      <section className="resChallenges">
        <div className="resSectionHead">
          <div className="resSectionKicker">— Residential Maintenance Challenges</div>
          <h2 className="resSectionTitle">
            Why regular maintenance
            <br />
            <em>matters for residential properties.</em>
          </h2>
          <p className="resSectionLead">
            Residential properties experience regular usage of electrical
            systems, water storage facilities, shared spaces and other essential
            infrastructure. A residential AMC plan helps bring these
            requirements into a structured maintenance schedule.
          </p>
        </div>

        <div className="resChallengesGrid">
          {maintenanceChallenges.map((c, i) => (
            <article className="resChallengeCard" key={c.title}>
              <span className="resChallengeNum">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{c.title}</h3>
              <p>{c.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="resFAQ">
        <div className="resFAQHead">
          <div className="resSectionKicker">— Frequently Asked Questions</div>
          <h2 className="resSectionTitle">
            Residential AMC
            <br />
            <em>questions answered.</em>
          </h2>
        </div>

        <div className="resFAQList">
          {faqs.map((faq, i) => (
            <details className="resFAQItem" key={faq.question}>
              <summary>
                <span className="resFAQIndex">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="resFAQQuestion">{faq.question}</span>
                <span className="resFAQToggle" aria-hidden="true" />
              </summary>
              <div className="resFAQAnswer">
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="resCTA">
        <div className="resCTAInner">
          <div className="resCTAKicker">— Let's Plan Your AMC</div>
          <h2>
            Give your property the
            <br />
            <em>maintenance attention it deserves.</em>
          </h2>
          <p>
            From individual homes and apartments to housing societies, high-rise
            buildings and gated communities, AMC Services Private Limited helps organise
            essential residential maintenance requirements through planned AMC
            solutions.
          </p>
          <div className="resCTAActions">
            <Link href="/contact" className="resBtn resBtnLight">
              Request a Residential AMC Quote <span>↗</span>
            </Link>
            <Link href="/contact" className="resBtn resBtnOutlineLight">
              Contact Our Team
            </Link>
          </div>
        </div>
        <div className="resCTAOrb" />
      </section>
    </div>
  );
}