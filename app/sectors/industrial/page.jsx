import Link from "next/link";
import "./industrial.scss";

// ==========================================
// INDUSTRIAL SECTOR SEO
// ==========================================

const siteUrl = "https://amc.liaisonbank.com";
const companyName = "AMC Services Private Limited";
const pageUrl = `${siteUrl}/sectors/industrial`;
const imageUrl = `${siteUrl}/images/sectors/industrial-hero.jpg`;
const imageAlt = "Industrial AMC services for factories and warehouses by AMC Services Private Limited";
const title = "Industrial AMC Services in Mumbai | AMC Services Private Limited";
const description = "AMC Services Private Limited provides industrial annual maintenance contracts for factories, manufacturing plants and warehouses in Mumbai and Navi Mumbai, including fire safety, electrical maintenance, pest control and water tank cleaning.";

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

const slugify = (str) =>
  str
    .toLowerCase()
    .trim()
    .replace(/&/g, "")            // strip ampersand entirely
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

export const categories = [
  ["Manufacturing Plants & Factories", "Operational infrastructure, electrical systems and fire safety arrangements need planned attention.", ["Fire extinguisher inspection and refilling coordination", "Electrical maintenance and audit support", "Industrial pest control", "Water tank cleaning and maintenance", "Relevant facility licensing and renewal assistance"]],
  ["Textile & Garment Industries", "Textile mills, garment factories and fabric processing facilities need consistent facility maintenance.", ["Fire safety maintenance", "Electrical inspection and maintenance support", "Pest control for production and storage areas", "Water tank cleaning", "Relevant licensing and renewal assistance"]],
  ["Pharmaceutical Industries", "Well-maintained infrastructure and controlled working environments support facility hygiene and reliability.", ["Facility-focused pest control", "Electrical maintenance and audit support", "Fire safety equipment maintenance", "Water tank cleaning", "Relevant facility documentation and renewal assistance"]],
  ["Chemical & Petrochemical Industries", "These facilities need particular attention to fire prevention, electrical infrastructure and general facility maintenance.", ["Fire extinguisher inspection and refilling coordination", "Electrical audit and maintenance support", "Pest management for eligible facility areas", "Water tank cleaning", "Relevant licensing and documentation assistance"], "Specialised hazardous-area inspections and process-safety services should be arranged separately with appropriately qualified professionals."],
  ["Food Processing Industries", "Hygienic premises, effective pest management and dependable infrastructure support clean production environments.", ["Industrial pest control", "Water tank cleaning", "Fire safety equipment maintenance", "Electrical maintenance and audit support", "Relevant licensing and renewal assistance"]],
  ["Engineering & Fabrication Units", "Machinery, electrical equipment and specialised production infrastructure need regular facility maintenance.", ["Electrical inspection and maintenance", "Fire safety equipment maintenance", "Pest control for office and storage areas", "Water tank cleaning", "Relevant facility documentation support"]],
  ["Automobile & Automotive Industries", "Automotive manufacturing, component production and workshops need consistent maintenance across work areas.", ["Fire safety maintenance", "Electrical audit and maintenance support", "Pest control", "Water tank cleaning", "Relevant licensing and renewal assistance"]],
  ["Warehouses & Logistics Centres", "Planned maintenance helps maintain clean, organised and safer storage and distribution environments.", ["Pest control for storage and warehouse areas", "Fire extinguisher maintenance", "Electrical maintenance support", "Water tank cleaning", "Relevant facility licensing assistance"]],
  ["Cold Storage Facilities", "Reliable infrastructure and regular attention to hygiene, electrical systems and fire safety support storage operations.", ["Electrical maintenance and audit support", "Fire safety equipment maintenance", "Pest control for suitable facility areas", "Water tank cleaning", "Relevant documentation and renewal assistance"]],
  ["Packaging & Printing Industries", "Machinery, electrical equipment and material storage areas benefit from preventive facility maintenance.", ["Fire safety equipment maintenance", "Electrical maintenance and audit support", "Pest control", "Water tank cleaning", "Relevant licensing and renewal assistance"]],
  ["Plastic & Rubber Industries", "Regular maintenance supports safer facility operations across machinery, raw material storage and production areas.", ["Fire extinguisher inspection and refilling coordination", "Electrical maintenance and audit support", "Pest control for eligible areas", "Water tank cleaning", "Relevant licensing and documentation assistance"]],
  ["Steel & Metal Industries", "Large industrial facilities need maintenance support for production areas, electrical infrastructure and fire safety equipment.", ["Fire safety equipment maintenance", "Electrical inspection and maintenance", "Pest control for office and storage areas", "Water tank cleaning", "Relevant facility documentation support"]],
  ["Paint & Colour Coating Units", "Facility maintenance, electrical infrastructure, fire safety and housekeeping-related requirements need attention.", ["Fire safety equipment maintenance", "Electrical audit and maintenance support", "Pest control for suitable facility areas", "Water tank cleaning", "Relevant licensing and renewal assistance"], "Specialised chemical handling, ventilation and hazardous-process assessments require qualified technical providers."],
  ["Power Plants & Utility Facilities", "Facility-level maintenance can help address selected electrical, fire safety and general maintenance requirements.", ["Fire safety equipment maintenance", "Electrical inspection and audit support", "Pest control for eligible areas", "Water tank cleaning", "Relevant documentation and renewal assistance"], "Specialised generation equipment, high-voltage systems and plant operations require authorised technical specialists."],
  ["Industrial Parks & MIDC Units", "Industrial parks and MIDC units accommodate diverse businesses with varied facility maintenance needs.", ["Fire safety maintenance", "Electrical audit and maintenance", "Industrial pest control", "Water tank cleaning", "Relevant licensing and renewal coordination"]],
  ["Workshops & Production Facilities", "Regular attention to machinery surroundings, electrical infrastructure, fire safety and hygiene supports workplace conditions.", ["Fire extinguisher maintenance", "Electrical inspection and maintenance", "Pest control", "Water tank cleaning", "Relevant facility documentation support"]],
].map(([name, description, services, note], index) => ({
  number: String(index + 1).padStart(2, "0"),
  name,
  slug: slugify(name),
  description,
  services,
  note,
}));


const services = [
  { number: "01", title: "Fire & Safety AMC", description: "Fire extinguisher inspection, refilling coordination, maintenance support and relevant fire safety documentation assistance.", href: "/services/fire-safety-amc", label: "Explore Fire & Safety AMC", icon: "✳" },
  { number: "02", title: "Electrical AMC", description: "Routine electrical maintenance, inspection coordination and electrical audit support for industrial facilities.", href: "/services/electrical-amc", label: "Explore Electrical AMC", icon: "⌁" },
  { number: "03", title: "Industrial Pest Control AMC", description: "Planned pest management for warehouses, production areas, offices, storage facilities and other suitable industrial spaces.", href: "/services/pest-control-amc", label: "Explore Pest Control AMC", icon: "⌘" },
  { number: "04", title: "Industrial Water Tank Cleaning AMC", description: "Scheduled cleaning and maintenance support for industrial water storage tanks and associated facilities.", href: "/services/water-tank-cleaning-amc", label: "Explore Water Tank Cleaning", icon: "◉" },
  { number: "05", title: "Licensing & Renewal Support", description: "Coordination and assistance with relevant industrial facility licences, renewals, certificates and documentation requirements.", href: "/services/licensing-amc", label: "Explore Licensing Support", icon: "▤" },
];

const benefits = [
  ["Industry-Focused Planning", "Maintenance activities are planned around the type of industrial establishment and its facility requirements."],
  ["Multiple Maintenance Services", "Coordinate fire safety, electrical maintenance, pest control and water tank cleaning through one service partner."],
  ["Scheduled Maintenance", "Planned service visits help maintain consistency and identify maintenance requirements early."],
  ["Safety-Oriented Approach", "Focus on essential facility maintenance and fire safety equipment to support a safer working environment."],
  ["Documentation & Service Records", "Maintain service reports and relevant maintenance records according to the agreed scope."],
  ["Ongoing Service Support", "Get continued coordination and assistance throughout the agreed AMC period."],
];

const process = [
  ["01", "Facility Assessment", "Understand your industrial facility, operational environment and essential maintenance requirements."],
  ["02", "AMC Planning", "Prepare a maintenance plan based on facility type, service requirements, maintenance frequency and agreed scope."],
  ["03", "Scheduled Maintenance", "Coordinate planned maintenance activities and service visits according to the AMC schedule."],
  ["04", "Reports & Support", "Provide service updates, maintenance records and ongoing coordination as agreed."],
];

const challenges = [
  ["Irregular fire extinguisher maintenance", "Scheduled inspection and refilling coordination"],
  ["Electrical maintenance requirements", "Planned inspection and audit support"],
  ["Pest activity in storage areas", "Preventive pest management"],
  ["Water tank hygiene concerns", "Scheduled tank cleaning"],
  ["Expiring facility-related licences", "Renewal tracking and documentation assistance"],
  ["Unplanned maintenance requirements", "Structured maintenance planning"],
];

const faqs = [
  ["What are Industrial AMC Services?", "Industrial AMC services are planned maintenance arrangements for selected facility systems and services. Depending on the agreement, they can include fire safety maintenance, electrical maintenance, pest control, water tank cleaning and licensing support."],
  ["Which industries does AMC Services Private Limited serve?", "AMC Services Private Limited supports a wide range of industrial establishments, including manufacturing plants, textile industries, pharmaceutical facilities, chemical units, food processing plants, engineering workshops, automotive industries, warehouses, cold storage facilities and MIDC units."],
  ["Does AMC Services Private Limited provide AMC services for manufacturing plants and factories?", "Yes. AMC support can be planned for manufacturing plants and factories based on their facility requirements, including fire safety, electrical maintenance, pest control and water tank cleaning."],
  ["Can we combine multiple maintenance services under one AMC?", "Yes. Eligible services can be combined into a customised AMC plan depending on the facility's requirements, service frequency and agreed scope."],
  ["Does AMC Services Private Limited provide industrial pest control?", "Yes. Pest control services can be arranged for suitable industrial environments, including warehouses, storage areas, production facilities and administrative spaces."],
  ["How frequently are industrial maintenance services scheduled?", "Service frequency depends on the type of service, facility conditions, operational requirements and the agreed AMC plan."],
  ["Does AMC Services Private Limited assist with industrial licensing and renewals?", "Yes. AMC Services Private Limited can provide coordination and documentation assistance for relevant licensing and renewal requirements, subject to the applicable authority and licence category."],
  ["How can I request an industrial AMC quotation?", "You can contact AMC Services Private Limited with your facility type, location, approximate area and required maintenance services. Our team can review your requirements and coordinate an appropriate AMC proposal."],
];

// ==========================================
// INDUSTRIAL SECTOR STRUCTURED DATA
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
      mainEntity: { "@id": `${pageUrl}#industries` },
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
      name: "Industrial Annual Maintenance Contract Services",
      serviceType: "Industrial Facility Maintenance",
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
        { "@type": "ListItem", position: 3, name: "Industrial", item: pageUrl },
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${pageUrl}#industries`,
      name: "Industrial Sectors We Serve",
      numberOfItems: categories.length,
      itemListElement: categories.map((category, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: category.name,
        url: `${pageUrl}/${category.slug}`,
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export default function IndustrialSectorPage() {
  return (
    <div className="industrialPage">
      <script
        id="amc-industrial-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />

      <section className="indHero">
        <div className="indHeroPattern" />
        <div className="indContainer indHeroGrid">
          <div className="indHeroCopy">
            <p className="indEyebrow"><span /> INDUSTRIAL SECTOR</p>
            <h1>Industrial <em>AMC Services</em></h1>
            <h2>Reliable Maintenance. Safer Facilities. Better Industrial Operations.</h2>
            <p className="indHeroText">Industrial facilities require dependable maintenance to support equipment reliability, workplace safety and smooth day-to-day operations. From manufacturing plants and factories to warehouses, processing units and industrial parks, every facility needs a planned approach to essential maintenance.</p>
            <p className="indHeroText">AMC Services Private Limited provides Annual Maintenance Contract (AMC) solutions and facility maintenance support for industrial establishments. Our services cover fire and safety maintenance, electrical maintenance, pest control, water tank cleaning and relevant licensing and renewal assistance.</p>
            <div className="indActions">
              <Link href="/services" className="indBtn indBtnPrimary">Explore AMC Services <span>↗</span></Link>
              <Link href="/quote-cart" className="indBtn indBtnOutline">Request an Industrial AMC</Link>
            </div>
            <div className="indHeroMeta"><span>01 — 16 INDUSTRY TYPES</span><span>05 CORE SERVICE VERTICALS</span><span>MUMBAI & NAVI MUMBAI</span></div>
          </div>
          <aside className="indHeroVisual" aria-label="Industrial maintenance overview">
            <div className="indVisualTop"><span>AMC SERVICES PRIVATE LIMITED</span></div>
            <div className="indVisualGraphic"><div className="indGraphicRing indRingOne" /><div className="indGraphicRing indRingTwo" /><div className="indGraphicCore"><span>INDUSTRIAL</span><strong>AMC</strong><small>FACILITY CARE</small></div><i className="indGraphicDot dotOne" /><i className="indGraphicDot dotTwo" /><i className="indGraphicDot dotThree" /></div>
            <div className="indVisualBottom"><strong>Maintenance, coordinated.</strong><span>Fire · Electrical · Pest · Water · Licensing</span></div>
          </aside>
        </div>
      </section>

      <section className="indIntro indSection">
        <div className="indContainer indIntroGrid">
          <div><p className="indKicker">PLANNED FACILITY CARE</p><h2>Industrial Maintenance Solutions <em>for Every Facility</em></h2></div>
          <div className="indIntroBody"><p>Industrial operations involve multiple systems, infrastructure and facility requirements. Regular maintenance helps identify potential issues, reduce unexpected disruptions and maintain a safer working environment.</p><p>At AMC Services Private Limited, we support industrial businesses with structured AMC solutions designed around their facility type, operational requirements and maintenance priorities.</p><p>Whether you operate a manufacturing plant, textile unit, pharmaceutical facility, warehouse or industrial workshop, our maintenance approach focuses on planned service activities, professional coordination and ongoing support.</p></div>
        </div>
      </section>

      <section className="indSection indCategories" id="industrial-categories">
        <div className="indContainer">
          <div className="indSectionHead"><div><p className="indKicker">INDUSTRIES WE SERVE</p><h2>Comprehensive AMC Support <em>Across Industrial Sectors</em></h2></div><p>Maintenance solutions for a wide range of industrial establishments, tailored to facility type and agreed requirements.</p></div>
          <div className="indCategoryGrid">
            {categories.map((item) => <article className="indCategoryCard" key={item.number}>
              <div className="indCardTop"><span>{item.number}</span><span className="indCardArrow">↗</span></div>
              <h3>{item.name}</h3><p className="indCardDescription">{item.description}</p>
              <p className="indListLabel">AMC SUPPORT INCLUDES</p>
              <ul>{item.services.map((service) => <li key={service}>{service}</li>)}</ul>
              {item.note && <p className="indNote">{item.note}</p>}
              <Link
                href={`/sectors/industrial/${item.slug}`}
                className="indTextLink"
              >
                Explore More <span>↗</span>
              </Link>
            </article>)}
          </div>
        </div>
      </section>

      <section className="indSection indServices" id="industrial-services">
        <div className="indContainer">
          <div className="indSectionHead indLightHead"><div><p className="indKicker">OUR INDUSTRIAL AMC SERVICES</p><h2>Essential Maintenance <em>Solutions</em></h2></div><p>AMC Services Private Limited offers coordinated AMC support across key facility maintenance requirements.</p></div>
          <div className="indServiceGrid">
            {services.map((service) => <article className="indServiceCard" key={service.number}>
              <div className="indServiceTop"><span>{service.number}</span><b>{service.icon}</b></div>
              <h3>{service.title}</h3><p>{service.description}</p>
              <Link href={service.href}>{service.label} <span>↗</span></Link>
            </article>)}
          </div>
          <p className="indDisclaimer">Service availability and scope depend on the facility, applicable requirements and the AMC agreement. Specialised industrial process maintenance is not included unless expressly agreed.</p>
        </div>
      </section>

      <section className="indSection indBenefits">
        <div className="indContainer">
          <div className="indSectionHead"><div><p className="indKicker">WHY AMC SERVICES PRIVATE LIMITED</p><h2>Maintenance Support That <em>Understands Industrial Requirements</em></h2></div><p>Industrial businesses need more than occasional maintenance. They need a planned service approach that considers their facility, priorities and operational requirements.</p></div>
          <div className="indBenefitGrid">{benefits.map(([title, description], i) => <article className="indBenefit" key={title}><span>{String(i + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div>
        </div>
      </section>

      <section className="indSection indProcess">
        <div className="indContainer">
          <div className="indSectionHead"><div><p className="indKicker">HOW WE WORK</p><h2>Our Industrial AMC <em>Process</em></h2></div><p>A structured approach to facility maintenance, from understanding your site to ongoing service coordination.</p></div>
          <div className="indProcessGrid">{process.map(([number, title, description]) => <article className="indProcessStep" key={number}><span>{number}</span><div className="indProcessLine" /><h3>{title}</h3><p>{description}</p></article>)}</div>
        </div>
      </section>

      <section className="indSection indChallenges">
        <div className="indContainer indChallengeGrid">
          <div><p className="indKicker">MAINTENANCE CHALLENGES</p><h2>Helping Address Everyday <em>Facility Challenges</em></h2><p className="indChallengeLead">Industrial facilities can face maintenance challenges that affect workplace conditions and daily operations. Planned AMC support helps organise essential service activities.</p><Link href="/contact" className="indTextLink">Talk to our team <span>↗</span></Link></div>
          <div className="indChallengeTable"><div className="indTableHead"><span>COMMON CHALLENGE</span><span>HOW AMC SUPPORT HELPS</span></div>{challenges.map(([challenge, support]) => <div className="indTableRow" key={challenge}><span>{challenge}</span><span>{support}</span></div>)}</div>
        </div>
      </section>

      <section className="indSection indFaq">
        <div className="indContainer indFaqGrid"><div><p className="indKicker">NEED TO KNOW</p><h2>Frequently Asked <em>Questions</em></h2><p>Find answers about industrial AMC coverage, service planning and quotations.</p><Link href="/contact" className="indTextLink">Ask us a question <span>↗</span></Link></div>
          <div className="indFaqList">{faqs.map(([question, answer], i) => <details className="indFaqItem" key={question}><summary><span>{String(i + 1).padStart(2, "0")}</span><strong>{question}</strong><i>+</i></summary><p>{answer}</p></details>)}</div>
        </div>
      </section>

      <section className="indFinalCta"><div className="indContainer indCtaInner"><div><p className="indKicker">AMC SERVICES PRIVATE LIMITED</p><h2>Keep Your Industrial Facility Ready <em>for Every Working Day.</em></h2><p>From manufacturing plants and warehouses to processing facilities and industrial units, planned maintenance plays an important role in supporting safer and more reliable operations.</p><p>Partner with AMC Services Private Limited for coordinated industrial AMC solutions designed around your facility requirements.</p></div><div className="indCtaActions"><Link href="/quote-cart" className="indBtn indBtnPrimary">Request an AMC Quote <span>↗</span></Link><Link href="/contact" className="indBtn indBtnLight">Contact Our Team</Link></div></div></section>
    </div>
  );
}
