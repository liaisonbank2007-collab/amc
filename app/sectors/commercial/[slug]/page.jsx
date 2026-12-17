import Link from "next/link";
import { notFound } from "next/navigation";
import {
  commercialSectors,
  commercialBase,
  getCommercialSector,
} from "../commercial-data";
import "../commercial.scss";
import "./commercial-slug.scss";

// ==========================================
// COMPANY AND IMAGE CONFIGURATION
// ==========================================

const origin = "https://amc.liaisonbank.com";
const companyName = "AMC Services Private Limited";
const imageUrl = `${origin}/images/sectors/commercial-hero.jpg`;
const imageAlt = "Commercial office and business property maintenance";
const imageWidth = 1200;
const imageHeight = 630;

const getUrl = (path) => new URL(path, origin).href;
const categoryPath = (slug) => `${commercialBase.replace(/\/+$/, "")}/${slug}`;

function getCategorySeo(item, slug) {
  const label = item.label || item.name;

  return {
    label,
    title: `${label} AMC Services in Mumbai | ${companyName}`,
    description: `${label} maintenance in Mumbai and Navi Mumbai: fire safety, electrical inspections, pest control, water tank cleaning and applicable licensing support.`,
    url: getUrl(categoryPath(slug)),
  };
}

// ==========================================
// STATIC ROUTES AND DYNAMIC SEO
// ==========================================

export const dynamicParams = false;

export function generateStaticParams() {
  return commercialSectors.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = getCommercialSector(slug);

  if (!item) notFound();

  const { title, description, url } = getCategorySeo(item, slug);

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
      images: [
        {
          url: imageUrl,
          width: imageWidth,
          height: imageHeight,
          type: "image/jpeg",
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: imageUrl, alt: imageAlt }],
    },
  };
}

// ==========================================
// COMMERCIAL CATEGORY STRUCTURED DATA
// ==========================================

function getSchema(item, slug) {
  const { label, title, description, url } = getCategorySeo(item, slug);
  const crumbs = [
    ["Home", "/"],
    ["Sectors", "/sectors"],
    ["Commercial", commercialBase],
    [item.name, categoryPath(slug)],
  ];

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
        isPartOf: { "@id": `${origin}/#website` },
        publisher: { "@id": `${origin}/#organization` },
        about: { "@id": `${url}#service` },
        mainEntity: { "@id": `${url}#service` },
        primaryImageOfPage: { "@id": `${url}#primaryimage` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "ImageObject",
        "@id": `${url}#primaryimage`,
        url: imageUrl,
        contentUrl: imageUrl,
        width: imageWidth,
        height: imageHeight,
        encodingFormat: "image/jpeg",
        caption: imageAlt,
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `${label} AMC Services`,
        serviceType: "Commercial Annual Maintenance Contract",
        description: item.description || description,
        url,
        provider: { "@id": `${origin}/#organization` },
        areaServed: [
          { "@type": "City", name: "Mumbai" },
          { "@type": "City", name: "Navi Mumbai" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${label} AMC Coverage`,
          itemListElement: item.services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service,
              provider: { "@id": `${origin}/#organization` },
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: crumbs.map(([name, path], i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item: getUrl(path),
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: item.faq.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };
}

const steps = [
  ["Site assessment", "Review property layout, assets, access restrictions and existing maintenance records."],
  ["Scope and quotation", "Agree service quantities, exclusions, visit frequency and pricing."],
  ["Maintenance calendar", "Coordinate visits around occupancy and operational schedules."],
  ["Service execution", "Carry out agreed work with suitable site precautions."],
  ["Reporting and review", "Record completed work, observations and follow-up requirements."],
];

function Section({ title, children, id }) {
  return <section id={id} className="csSection"><h2>{title}</h2>{children}</section>;
}

// ==========================================
// COMMERCIAL CATEGORY PAGE
// ==========================================

export default async function CommercialSlugPage({ params }) {
  const { slug } = await params;
  const item = getCommercialSector(slug);
  if (!item) notFound();

  const schema = getSchema(item, slug);
  const { label } = getCategorySeo(item, slug);

  return (
    <div className="commercialPage csPage">
      <script
        id="amc-commercial-category-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />

      <section className="commercialHero csHero">
        <div className="commercialHeroContent">
          <div className="commercialEyebrow"><span />COMMERCIAL SECTOR / AMC</div>
          <h1>{item.name}<span>AMC Services</span></h1>
          <p>{item.description} AMC Services Private Limited helps businesses in Mumbai and Navi Mumbai organise essential maintenance around their operational requirements.</p>
          <div className="commercialHeroActions">
            <Link className="commercialPrimaryBtn" href="/contact">Request AMC quotation ↗</Link>
            <a className="commercialTextLink" href="#service-scope">Explore service scope ↓</a>
          </div>
        </div>
        <aside className="csHeroAside">
          <strong>Planned maintenance</strong>
          <p>Fire safety · Electrical · Pest control · Water hygiene · Licensing</p>
        </aside>
      </section>

      <Section title={`Maintenance requirements for ${item.name}`}>
        <p>{item.intro}</p>
        <p>Maintenance planning can cover {item.areas.toLowerCase()}. The final scope depends on access, equipment condition and the responsibilities agreed with property management.</p>
        <div className="csPanel"><strong>Properties we support</strong><p>{item.idealFor}</p></div>
      </Section>

      <Section title="Operational challenges">
        <div className="csGrid">
          {item.challenges.map((risk, i) => (
            <article key={risk}><small>PRIORITY 0{i + 1}</small><h3>{risk}</h3><p>{item.checklist[i]}</p></article>
          ))}
        </div>
      </Section>

      <Section id="service-scope" title={`${label} AMC service scope`}>
        <div className="csGrid">
          {item.services.map((service, i) => (
            <article key={service}><small>SERVICE 0{i + 1}</small><h3>{service}</h3></article>
          ))}
        </div>
        <p>Documentation support: {item.licensing}. Statutory approvals remain subject to the relevant authorities. Repairs, replacement parts and specialist equipment servicing are included only if agreed in the quotation.</p>
      </Section>

      <Section title="Preventive maintenance checklist">
        <ul className="csChecklist">
          {item.checklist.map(check => <li key={check}>{check}</li>)}
          <li>Maintain visit records and follow up on outstanding observations.</li>
          <li>Confirm the next service date and responsible site contact.</li>
        </ul>
      </Section>

      <Section title="Benefits of a planned AMC">
        <div className="csGrid">
          {[
            ["Operational continuity", `Plan maintenance around the use of ${item.areas.toLowerCase()}.`],
            ["Preventive risk management", item.challenges.length ? `Address recurring concerns such as ${item.challenges[0].toLowerCase()} through agreed inspections and follow-ups.` : "Address recurring maintenance concerns through agreed inspections and follow-ups."],
            ["Coordinated service records", "Keep track of agreed visits, observations and applicable renewal dates."],
          ].map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}
        </div>
      </Section>

      <Section title="How our AMC process works">
        <ol className="csGrid csSteps">
          {steps.map(([title, body], i) => <li key={title}><small>STEP 0{i + 1}</small><h3>{title}</h3><p>{body}</p></li>)}
        </ol>
      </Section>

      <Section title={`${label} AMC in Mumbai and Navi Mumbai`}>
        <p>Discuss maintenance requirements for single properties or multiple locations across Mumbai and Navi Mumbai. Service availability, access and visit schedules are confirmed during assessment.</p>
        <h3>AMC cost and quotation</h3>
        <p>{item.faq[1]?.answer || "Pricing depends on property size, service scope and frequency."}</p>
        <Link className="commercialPrimaryBtn" href="/contact">Get a customised proposal ↗</Link>
      </Section>

      <Section title="Frequently asked questions">
        <div className="commercialFAQList">
          {item.faq.map(({ question, answer }) => (
            <details className="commercialFAQItem" key={question}>
              <summary>{question}<span className="commercialFAQIcon" aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section title="Explore other commercial sectors">
        <div className="csRelated">
          {commercialSectors.filter(s => s.slug !== slug).map(s => (
            <Link key={s.slug} href={categoryPath(s.slug)}>{s.name} ↗</Link>
          ))}
        </div>
      </Section>

      <section className="commercialCTA">
        <div className="commercialCTAContent">
          <h2>Plan your next maintenance cycle.</h2>
          <p>Share your property details and service requirements for a tailored AMC proposal.</p>
        </div>
        <Link className="commercialPrimaryBtn light" href="/contact">Contact AMC Services Private Limited ↗</Link>
      </section>
    </div>
  );
}
