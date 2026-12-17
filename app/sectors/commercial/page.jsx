import Link from "next/link";
import { commercialSectors as commercialPropertyTypes, commercialBase } from "./commercial-data";
import "./commercial.scss";

// ==========================================
// COMMERCIAL SECTOR SEO
// ==========================================

const siteUrl = "https://amc.liaisonbank.com";
const companyName = "AMC Services Private Limited";
const pageUrl = `${siteUrl}/sectors/commercial`;
const imageUrl = `${siteUrl}/images/sectors/commercial-hero.jpg`;
const imageAlt = "Commercial AMC services for businesses and office buildings by AMC Services Private Limited";
const title = "Commercial AMC Services in Mumbai | AMC Services Private Limited";
const description = "AMC Services Private Limited provides commercial annual maintenance contracts for offices, hotels, restaurants, hospitals, malls and institutions in Mumbai and Navi Mumbai, including fire safety, electrical maintenance, pest control and water tank cleaning.";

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

const serviceSolutions = [
  {
    number: "01",
    title: "Fire & Safety AMC",
    description:
      "Support your property's fire safety infrastructure through scheduled maintenance and service coordination.",
    items: [
      "Fire extinguisher inspection and refilling.",
      "ABC fire extinguisher refilling.",
      "Fire safety equipment maintenance.",
      "Fire audit and applicable Form B certificate assistance.",
      "Fire safety documentation and renewal support.",
    ],
  },
  {
    number: "02",
    title: "Electrical AMC",
    description:
      "Maintain electrical infrastructure through planned inspections and maintenance support.",
    items: [
      "Electrical audits.",
      "Routine electrical inspections.",
      "Advanced electrical inspection support.",
      "Electrical maintenance coordination.",
      "Identification of potential electrical maintenance concerns.",
    ],
  },
  {
    number: "03",
    title: "Pest Control AMC",
    description:
      "Maintain hygienic commercial environments with preventive pest management solutions.",
    items: [
      "Cockroach control.",
      "Rodent control.",
      "Termite treatment.",
      "Bed bug treatment.",
      "Ant and spider control.",
      "Lizard management.",
      "Preventive pest management for kitchens, offices and commercial premises.",
    ],
  },
  {
    number: "04",
    title: "Water Tank Cleaning AMC",
    description:
      "Maintain water storage hygiene through scheduled cleaning and maintenance services.",
    items: [
      "Residential and commercial tank cleaning.",
      "Industrial water tank cleaning.",
      "Overhead water tank cleaning.",
      "Underground water tank cleaning.",
      "Scheduled cleaning arrangements.",
    ],
  },
  {
    number: "05",
    title: "Licensing & Renewal Support",
    description:
      "Get assistance with applicable business licences, renewals and regulatory documentation.",
    items: [
      "Fire Compliance Certificate assistance.",
      "FSSAI licence assistance.",
      "Health Licence and Eating House Licence assistance.",
      "Shop & Establishment registration and renewal assistance.",
      "Signboard licence assistance.",
      "Other applicable business licensing and documentation services.",
    ],
  },
  {
    number: "06",
    title: "Facility Maintenance Coordination",
    description:
      "Organise recurring maintenance requirements through a coordinated service approach.",
    items: [
      "Property maintenance planning.",
      "Scheduled service coordination.",
      "Maintenance follow-ups.",
      "Service reporting.",
      "Ongoing support for recurring maintenance requirements.",
    ],
  },
];

const whyChooseUs = [
  {
    title: "Preventive Maintenance",
    description:
      "Plan recurring maintenance activities to identify potential issues before they develop into major operational concerns.",
  },
  {
    title: "Improved Infrastructure Reliability",
    description:
      "Support the reliability of essential electrical, fire safety, water storage and facility infrastructure.",
  },
  {
    title: "Safety-Focused Approach",
    description:
      "Prioritise essential fire safety maintenance, inspections and applicable documentation support.",
  },
  {
    title: "Multiple Services Under One Roof",
    description:
      "Coordinate fire safety, electrical, pest control, water tank cleaning and licensing support through one service partner.",
  },
  {
    title: "Scheduled Service Management",
    description:
      "Organise maintenance activities according to the property's operational requirements and agreed service schedule.",
  },
  {
    title: "Dedicated Support Team",
    description:
      "Get assistance with service coordination, maintenance follow-ups and ongoing AMC requirements.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Understand Your Property",
    description:
      "We understand your commercial property type, infrastructure, business activities and maintenance requirements.",
  },
  {
    number: "02",
    title: "Site Assessment",
    description:
      "We assess the relevant maintenance areas and identify the services required for your premises.",
  },
  {
    number: "03",
    title: "AMC Planning",
    description:
      "We prepare a suitable maintenance plan based on property requirements, service frequency and selected services.",
  },
  {
    number: "04",
    title: "Scheduled Maintenance",
    description:
      "Our team coordinates the agreed maintenance activities according to the AMC schedule.",
  },
  {
    number: "05",
    title: "Reporting & Support",
    description:
      "We provide service updates, maintenance reports where applicable and ongoing coordination support.",
  },
];

const industriesSupported = [
  "Food & Beverage (F&B)",
  "Hospitality & Tourism",
  "Healthcare & Medical Services",
  "Information Technology",
  "Banking & Financial Services",
  "Education & Training",
  "Retail & Wholesale",
  "Entertainment & Recreation",
  "Fitness & Sports",
  "Corporate & Professional Services",
  "Government & Public Institutions",
  "Commercial Real Estate",
];

const faqs = [
  {
    question: "What are commercial AMC services?",
    answer:
      "Commercial AMC services are planned maintenance solutions for business properties. They may include fire safety, electrical maintenance, pest control, water tank cleaning, licensing assistance and other recurring facility maintenance requirements.",
  },
  {
    question: "Which commercial properties can take AMC services from AMC Services Private Limited?",
    answer:
      "We support restaurants, cafés, hotels, resorts, banquet halls, hospitals, offices, IT parks, shopping malls, retail stores, supermarkets, educational institutions, banks, cinemas, gyms, commercial complexes and government buildings.",
  },
  {
    question: "What services are included in a commercial AMC package?",
    answer:
      "Depending on the selected package, services may include fire extinguisher maintenance, electrical audits, pest control, water tank cleaning, licence renewal assistance and other agreed maintenance services.",
  },
  {
    question: "Can I select individual AMC services?",
    answer:
      "Yes. Businesses can discuss individual maintenance requirements or choose a combination of services based on their property type and operational needs.",
  },
  {
    question: "Do you provide AMC services for restaurants and commercial kitchens?",
    answer:
      "Yes. We support restaurants, cafés, QSRs, cloud kitchens and other food businesses with services such as pest control, fire extinguisher maintenance, electrical inspections, water tank cleaning and applicable licensing assistance.",
  },
  {
    question: "Do you provide commercial fire safety maintenance?",
    answer:
      "Yes. Our fire and safety support includes fire extinguisher inspection, refilling and applicable fire safety documentation assistance, depending on the agreed service scope.",
  },
  {
    question: "How is the commercial AMC cost calculated?",
    answer:
      "AMC pricing depends on property size, location, service requirements, maintenance frequency, equipment and the selected package. A site assessment helps determine the appropriate scope and quotation.",
  },
  {
    question: "Can multiple commercial locations be covered under one AMC arrangement?",
    answer:
      "Multi-location requirements can be discussed. Service coverage, scheduling and pricing are planned according to the number of properties, locations and selected services.",
  },
  {
    question: "How can I request a commercial AMC quotation?",
    answer:
      "You can contact AMC Services Private Limited with your property details, business category and maintenance requirements. Our team can understand your needs and assist with a suitable AMC proposal.",
  },
];

// ==========================================
// COMMERCIAL SECTOR STRUCTURED DATA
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
      mainEntity: { "@id": `${pageUrl}#commercial-categories` },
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
      name: "Commercial Annual Maintenance Contract Services",
      serviceType: "Commercial Property Maintenance",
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
        { "@type": "ListItem", position: 3, name: "Commercial", item: pageUrl },
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${pageUrl}#commercial-categories`,
      name: "Commercial Property Types We Serve",
      numberOfItems: commercialPropertyTypes.length,
      itemListElement: commercialPropertyTypes.map((category, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: category.name,
        url: new URL(`${commercialBase}/${category.slug}`, siteUrl).href,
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

export default function CommercialSectorPage() {
  return (
    <div className="commercialPage">
      <script
        id="amc-commercial-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />

      {/* HERO */}
      <section className="commercialHero">
        <div className="commercialHeroGlow" />

        <div className="commercialHeroContent commercialReveal commercialReveal--hero isVisible">
          <div className="commercialEyebrow">
            <span />
            Sectors / COMMERCIAL SECTOR
          </div>

          <h1>
            Commercial AMC
            <span>Solutions.</span>
          </h1>

          <p>
            Keeping businesses running without interruption. From restaurants
            and hotels to hospitals, corporate offices, shopping malls and
            educational institutions, AMC Services Private Limited provides integrated
            maintenance solutions designed to support commercial properties
            through planned maintenance, preventive services, technical
            inspections and essential facility support.
          </p>

          <div className="commercialHeroActions">
            <Link href="/contact" className="commercialPrimaryBtn">
              Explore AMC Services
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 17L17 7M17 7H8M17 7V16" />
              </svg>
            </Link>
            <Link href="#commercial-industries" className="commercialTextLink">
              Explore Commercial Categories <span>↓</span>
            </Link>
          </div>
        </div>

        <aside className="commercialHeroSide commercialReveal commercialReveal--right isVisible">
          <div className="commercialHeroOrbit">
            <span className="commercialOrbitRing commercialOrbitRing--one" />
            <span className="commercialOrbitRing commercialOrbitRing--two" />
            <span className="commercialOrbitDot" />
            <strong className="commercialHeroNumber">14</strong>
          </div>
          <div className="commercialHeroSideText">
            <strong>Commercial Categories</strong>
            <span>Maintenance for diverse business spaces</span>
          </div>
          <div className="commercialHeroLine" />
          <span className="commercialHeroTag">
            FIRE SAFETY · ELECTRICAL · PEST · WATER
          </span>
        </aside>

        <div className="commercialHeroBottom">
          <span>COMMERCIAL PROPERTY AMC</span>
          <span>PLANNED MAINTENANCE</span>
          <span>LIAISON BANK</span>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="commercialOverview">
        <div className="commercialSectionHeading commercialReveal commercialReveal--up isVisible">
          <div>
            <div className="commercialEyebrow">
              <span />
              COMMERCIAL PROPERTY MAINTENANCE
            </div>
            <h2>
              Keep Your Business Moving
              <span> With Planned Maintenance.</span>
            </h2>
          </div>
          <p>
            Every commercial establishment depends on reliable infrastructure,
            safe operations and well-maintained facilities. Our approach brings
            together fire safety, electrical maintenance, pest management,
            water tank cleaning, licensing and other essential maintenance
            requirements under one coordinated service framework.
          </p>
        </div>

        <div className="commercialCards">
          <article className="commercialCard commercialReveal commercialReveal--up isVisible">
            <div className="commercialCardTop">
              <span className="commercialCardNumber">01 / FOOD & HOSPITALITY</span>
              <span className="commercialCardArrow">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 17L17 7M17 7H8M17 7V16" />
                </svg>
              </span>
            </div>
            <div className="commercialCardGraphic">
              <div className="commercialGraphicShape commercialGraphicShape--food" />
              <div className="commercialGraphicLine" />
              <div className="commercialGraphicDot" />
            </div>
            <div className="commercialCardBottom">
              <span className="commercialCardLabel">BUSINESS ENVIRONMENTS</span>
              <h3 className="commercialCardTitle">Food & Hospitality</h3>
              <p className="commercialCardDescription">
                Maintenance support for restaurants, cafés, QSRs, hotels,
                resorts, bakeries and event venues.
              </p>
              <Link href="#commercial-industries" className="commercialCardExplore">
                Explore Categories <span>↗</span>
              </Link>
            </div>
          </article>

          <article className="commercialCard commercialReveal commercialReveal--up isVisible">
            <div className="commercialCardTop">
              <span className="commercialCardNumber">02 / BUSINESS & RETAIL</span>
              <span className="commercialCardArrow">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 17L17 7M17 7H8M17 7V16" />
                </svg>
              </span>
            </div>
            <div className="commercialCardGraphic">
              <div className="commercialGraphicShape commercialGraphicShape--business" />
              <div className="commercialGraphicLine" />
              <div className="commercialGraphicDot" />
            </div>
            <div className="commercialCardBottom">
              <span className="commercialCardLabel">WORKPLACES & CUSTOMER SPACES</span>
              <h3 className="commercialCardTitle">Business & Retail</h3>
              <p className="commercialCardDescription">
                Planned services for offices, IT parks, malls, showrooms,
                supermarkets and commercial complexes.
              </p>
              <Link href="#commercial-industries" className="commercialCardExplore">
                Explore Categories <span>↗</span>
              </Link>
            </div>
          </article>

          <article className="commercialCard commercialReveal commercialReveal--up isVisible">
            <div className="commercialCardTop">
              <span className="commercialCardNumber">03 / INSTITUTIONS</span>
              <span className="commercialCardArrow">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 17L17 7M17 7H8M17 7V16" />
                </svg>
              </span>
            </div>
            <div className="commercialCardGraphic">
              <div className="commercialGraphicShape commercialGraphicShape--institutions" />
              <div className="commercialGraphicLine" />
              <div className="commercialGraphicDot" />
            </div>
            <div className="commercialCardBottom">
              <span className="commercialCardLabel">PUBLIC & PROFESSIONAL FACILITIES</span>
              <h3 className="commercialCardTitle">Institutions & Healthcare</h3>
              <p className="commercialCardDescription">
                Facility maintenance support for hospitals, clinics,
                educational campuses, banks and institutions.
              </p>
              <Link href="#commercial-industries" className="commercialCardExplore">
                Explore Categories <span>↗</span>
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* COMMERCIAL INDUSTRY DIRECTORY */}
      <section className="commercialIndustries" id="commercial-industries">
        <div className="commercialIndustriesHeader commercialReveal commercialReveal--up isVisible">
          <div>
            <div className="commercialEyebrow">
              <span />
              COMMERCIAL SECTORS WE SUPPORT
            </div>
            <h2>
              Maintenance Across
              <span> Business Categories.</span>
            </h2>
            <p>
              Each commercial property has different operational needs.
              Explore the business categories for which AMC services can be
              planned according to the facility, selected scope and service
              frequency.
            </p>
          </div>
          <Link href="/contact" className="commercialPrimaryBtn">
            Discuss Your Property
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 17L17 7M17 7H8M17 7V16" />
            </svg>
          </Link>
        </div>

        <div className="commercialDetail commercialReveal commercialReveal--clip isVisible">
          <div className="commercialDetailIntro">
            <span className="commercialDetailKicker">
              LIAISON BANK / COMMERCIAL
            </span>
            <span className="commercialDetailBigNumber">14</span>
            <h3>Commercial Property AMC</h3>
            <h4>One coordinated approach to essential maintenance.</h4>
            <p>
              From customer-facing business spaces to institutional facilities,
              plan relevant maintenance services around your property
              requirements.
            </p>
            <div className="commercialDetailStats">
              <strong>14</strong>
              <span>
                Commercial
                <br />
                property categories
              </span>
            </div>
          </div>

          <div className="commercialIndustryList">
            <div className="commercialListHeading">
              <div>
                <span className="commercialListEyebrow">COMMERCIAL DIRECTORY</span>
                <strong>Business Categories</strong>
              </div>
              <span className="commercialListCount">14 CATEGORIES</span>
            </div>

            <div className="commercialListGrid">
              {commercialPropertyTypes.map((item, index) => (
                <Link
                  href={`${commercialBase}/${item.slug}`}
                  className="commercialListItem"
                  key={item.name}
                  style={{ "--item-index": index }}
                >
                  <span className="commercialListNumber">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="commercialListName">{item.name}</span>
                  <span className="commercialListArrow">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M7 17L17 7M17 7H8M17 7V16" />
                    </svg>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Detailed property breakdown */}
        <div className="commercialPropertyDetails">
          {commercialPropertyTypes.map((item, index) => (
            <article
              className="commercialPropertyDetail commercialReveal commercialReveal--up isVisible"
              key={item.name}
            >
              <div className="commercialPropertyDetailHeader">
                <span className="commercialPropertyDetailNumber">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
              <ul className="commercialPropertyServices">
                {item.services.map((service) => (
                  <li key={service}>{service}</li>
                ))}
              </ul>
              <p className="commercialPropertyIdeal">
                <strong>Ideal for:</strong> {item.idealFor}
              </p>
              <Link href={`${commercialBase}/${item.slug}`} className="commercialPropertyLink">
                Explore This Category <span>↗</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* SERVICE SOLUTIONS */}
      <section className="commercialSolutions">
        <div className="commercialSectionHeading commercialReveal commercialReveal--up isVisible">
          <div>
            <div className="commercialEyebrow">
              <span />
              OUR COMMERCIAL AMC SERVICE SOLUTIONS
            </div>
            <h2>
              One Partner.
              <span> Multiple Maintenance Requirements.</span>
            </h2>
          </div>
          <p>
            AMC Services Private Limited brings essential commercial maintenance services
            together through a coordinated approach. We help businesses
            organise recurring maintenance activities and address important
            infrastructure requirements.
          </p>
        </div>

        <div className="commercialSolutionsGrid">
          {serviceSolutions.map((solution) => (
            <article
              className="commercialSolutionCard commercialReveal commercialReveal--up isVisible"
              key={solution.title}
            >
              <span className="commercialSolutionNumber">{solution.number}</span>
              <h3>{solution.title}</h3>
              <p>{solution.description}</p>
              <ul>
                {solution.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="commercialSolutionsNote">
          Service availability and scope depend on property type, site
          assessment, applicable requirements and selected AMC package.
        </p>
      </section>

      {/* WHY CHOOSE LIAISON BANK */}
      <section className="commercialWhy">
        <div className="commercialSectionHeading commercialReveal commercialReveal--up isVisible">
          <div>
            <div className="commercialEyebrow">
              <span />
              WHY LIAISON BANK AMC
            </div>
            <h2>
              Maintenance That Supports
              <span> Business Continuity.</span>
            </h2>
          </div>
          <p>
            Commercial properties have different infrastructure, operational
            demands and maintenance priorities. Our approach focuses on helping
            businesses manage these requirements through organised and
            dependable AMC support.
          </p>
        </div>

        <div className="commercialWhyGrid">
          {whyChooseUs.map((item, index) => (
            <article
              className="commercialWhyCard commercialReveal commercialReveal--up isVisible"
              key={item.title}
            >
              <span className="commercialWhyNumber">
                {String(index + 1).padStart(2, "0")} / BENEFIT
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="commercialProcess">
        <div className="commercialSectionHeading commercialReveal commercialReveal--up isVisible">
          <div>
            <div className="commercialEyebrow">
              <span />
              OUR COMMERCIAL AMC WORKING PROCESS
            </div>
            <h2>
              A Structured Approach
              <span> To Property Maintenance.</span>
            </h2>
          </div>
          <p>
            A clear process helps align the maintenance scope with your
            property type, operational priorities and selected AMC services.
          </p>
        </div>

        <ol className="commercialProcessTrack">
          {processSteps.map((step) => (
            <li className="commercialProcessStep" key={step.number}>
              <span className="commercialProcessDot" />
              <span className="commercialProcessStepNumber">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* INDUSTRIES WE SUPPORT */}
      <section className="commercialIndustriesSupported">
        <div className="commercialSectionHeading commercialReveal commercialReveal--up isVisible">
          <div>
            <div className="commercialEyebrow">
              <span />
              INDUSTRIES WE SUPPORT
            </div>
            <h2>
              Across Multiple
              <span> Business Industries.</span>
            </h2>
          </div>
          <p>
            Our commercial AMC solutions are designed to support businesses
            across multiple industries.
          </p>
        </div>

        <div className="commercialIndustryTags">
          {industriesSupported.map((industry) => (
            <span className="commercialIndustryTag" key={industry}>
              {industry}
            </span>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="commercialFAQ">
        <div className="commercialSectionHeading commercialReveal commercialReveal--up isVisible">
          <div>
            <div className="commercialEyebrow">
              <span />
              FREQUENTLY ASKED QUESTIONS
            </div>
            <h2>
              Commercial AMC
              <span> Questions Answered.</span>
            </h2>
          </div>
          <p>
            Find answers to common questions about commercial property
            maintenance and annual maintenance contract services.
          </p>
        </div>

        <div className="commercialFAQList">
          {faqs.map((faq, index) => (
            <details className="commercialFAQItem" key={faq.question}>
              <summary>
                <span>
                  {String(index + 1).padStart(2, "0")}. {faq.question}
                </span>
                <span className="commercialFAQIcon" aria-hidden="true" />
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="commercialCTA">
        <div className="commercialCTAGlow" />
        <div className="commercialCTAContent">
          <div className="commercialEyebrow">
            <span />
            LET'S PLAN YOUR AMC
          </div>
          <h2>
            Focus On Your Business.
            <br />
            We'll Help Manage The Maintenance.
          </h2>
          <p>
            Your business deserves infrastructure that is maintained, organised
            and ready to support everyday operations. Tell us about your
            commercial property and maintenance requirements — AMC Services Private Limited can
            help you identify a suitable combination of services and plan the
            next steps.
          </p>
        </div>
        <Link href="/contact" className="commercialPrimaryBtn light">
          Request an AMC Consultation
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 17L17 7M17 7H8M17 7V16" />
          </svg>
        </Link>
      </section>
    </div>
  );
}