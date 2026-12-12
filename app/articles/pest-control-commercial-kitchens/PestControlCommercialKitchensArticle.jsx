"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./page.module.scss";
import Navbar from "@/components/Navbar/Navbar";

const SITE_URL = "https://www.amc.liaisonbank.com";
const PAGE_URL = `${SITE_URL}/articles/pest-control-for-commercial-kitchens`;
const FEATURED_IMAGE = "/images/pest-control-for-commercial-kitchens1.jpg";

const links = {
  amc: "/",
  pest: "/services/pest-control",
  restaurant: "/industries/restaurant",
  hospitality: "/industries/hospitality",
  food: "/industries/food-beverage",
  fire: "/services/fire-extinguisher-refilling",
  water: "/services/water-tank-cleaning",
  electrical: "/services/electrical-audit",
  contact: "/contact",
};

const sections = [
  ["introduction", "Why pest control is important"],
  ["common-pests", "Common pest problems"],
  ["why-amc", "Why commercial kitchens need AMC"],
  ["services", "Pest control AMC services"],
  ["industries", "Industries that need pest control"],
  ["approach", "Liaison Bank's AMC approach"],
  ["prevention", "Prevention tips"],
  ["why-liaison-bank", "Why choose Liaison Bank"],
  ["faqs", "Frequently asked questions"],
  ["conclusion", "Conclusion"],
];

const faqs = [
  {
    q: "Why is pest control important for commercial kitchens?",
    a: "Pest control helps reduce cockroach, rodent, fly and ant activity, supporting kitchen hygiene, food protection and cleaner working environments.",
  },
  {
    q: "What is a Pest Control AMC?",
    a: "A Pest Control Annual Maintenance Contract is a planned service arrangement that includes scheduled inspections, preventive treatments and pest monitoring based on the property's requirements.",
  },
  {
    q: "Which businesses need commercial kitchen pest control?",
    a: "Restaurants, hotels, resorts, cafes, bakeries, sweet shops, catering companies, banquet facilities and food processing units can benefit from professional pest management.",
  },
  {
    q: "How often should commercial kitchens receive pest control services?",
    a: "The frequency depends on kitchen size, pest activity, site conditions and business requirements. A professional site assessment can help determine an appropriate maintenance schedule.",
  },
  {
    q: "Does Liaison Bank provide pest control AMC services for restaurants and hotels?",
    a: "Liaison Bank offers AMC solutions for commercial establishments, including pest control maintenance requirements for food-related businesses. Contact the team to discuss your property and service requirements.",
  },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Pest Control for Commercial Kitchens: Why Regular AMC Is Essential for Food Businesses",
  description:
    "Protect your commercial kitchen from pests with professional pest control AMC services. Explore preventive pest management for restaurants, hotels, cafes and food businesses.",
  mainEntityOfPage: PAGE_URL,
  image: [`${SITE_URL}${FEATURED_IMAGE}`],
  author: { "@type": "Organization", name: "Liaison Bank", url: SITE_URL },
  publisher: {
    "@type": "Organization",
    name: "Liaison Bank",
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
  },
  articleSection: "Annual Maintenance Contracts",
  keywords: [
    "Pest Control for Commercial Kitchens",
    "Commercial Kitchen Pest Control",
    "Pest Control AMC Services",
    "Restaurant Pest Control Services",
    "Annual Pest Control Maintenance",
    "Commercial Pest Management",
    "Food Industry Pest Control",
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Articles", item: `${SITE_URL}/articles` },
    { "@type": "ListItem", position: 3, name: "Pest Control for Commercial Kitchens", item: PAGE_URL },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

function SectionHeading({ eyebrow, children }) {
  return (
    <div className={styles.sectionHeading}>
      <span>{eyebrow}</span>
      <h2>{children}</h2>
    </div>
  );
}

function RelatedLink({ href, children }) {
  return (
    <Link className={styles.inlineLink} href={href}>
      {children}
      <span aria-hidden="true"> ↗</span>
    </Link>
  );
}

export default function PestControlCommercialKitchensPage() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState(sections[0][0]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setProgress(total > 0 ? Math.min(100, (doc.scrollTop / total) * 100) : 0);

      let current = sections[0][0];
      for (const [id] of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) current = id;
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <Navbar />

      <div className={styles.progressBar} aria-hidden="true">
        <span style={{ transform: `scaleX(${progress / 100})` }} />
      </div>

      <main className={styles.amcArticles}>
        <JsonLd data={articleSchema} />
        <JsonLd data={breadcrumbSchema} />
        <JsonLd data={faqSchema} />

        <div className={styles.topLine} />

        <div className={styles.shell}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/articles">Articles</Link>
            <span>/</span>
            <span aria-current="page">Pest Control for Commercial Kitchens</span>
          </nav>

          {/* ─── HERO ─────────────────────────────────────────── */}
          <header className={styles.hero}>
            <div className={styles.heroCopy}>
              <div className={styles.kicker}>
                <span /> AMC INSIGHTS <span className={styles.kickerDot}>•</span> PEST CONTROL
              </div>

              <h1>
                Pest Control for <em>Commercial Kitchens</em>
              </h1>

              <p className={styles.heroSubtitle}>
                Why Regular AMC Is Essential for Food Businesses
              </p>

              <p className={styles.heroIntro}>
                A practical guide to preventive pest management for restaurants, hotels,
                cafes, catering facilities and food businesses.
              </p>

              <div className={styles.heroMeta}>
                <span className={styles.brandMark}>LB</span>
                <span>
                  <strong>Liaison Bank</strong>
                  <small>AMC Knowledge Centre</small>
                </span>
                <i />
                <span className={styles.readTime}>8 MIN READ</span>
                <i />
                <span className={styles.metaTag}>UPDATED 2024</span>
              </div>
            </div>

            <div className={styles.heroVisual}>
              <div className={styles.heroFrameAccent} aria-hidden="true" />
              <div className={styles.imageFrame}>
                <Image
                  src={FEATURED_IMAGE}
                  alt="Pest control maintenance in a commercial restaurant kitchen"
                  fill
                  priority
                  sizes="(max-width: 800px) 100vw, 48vw"
                  className={styles.heroImage}
                />
                <div className={styles.imageOverlay} />
                <div className={styles.imageLabel}>
                  <span /> PREVENTIVE MAINTENANCE
                </div>
              </div>

              <div className={styles.heroNote}>
                <span>01</span>
                <div>
                  <strong>Protect your kitchen</strong>
                  <small>Plan ahead. Maintain hygiene.</small>
                </div>
              </div>

              <div className={styles.heroChip}>
                <span>AMC</span>
                <strong>Planned Service</strong>
              </div>
            </div>

            <div className={styles.heroOrb} />
          </header>

          {/* ─── LAYOUT ───────────────────────────────────────── */}
          <div className={styles.articleLayout}>
            <aside className={styles.sidebar}>
              <div className={styles.tocCard}>
                <div className={styles.tocTitle}>
                  <span>IN THIS ARTICLE</span>
                  <span className={styles.tocIcon}>☷</span>
                </div>
                <ol>
                  {sections.map(([id, label], index) => (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        className={activeId === id ? styles.tocActive : ""}
                      >
                        <span className={styles.tocNum}>{String(index + 1).padStart(2, "0")}</span>
                        <span className={styles.tocLabel}>{label}</span>
                        <span className={styles.tocBullet} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ol>

                <div className={styles.sidebarCta}>
                  <span className={styles.miniLabel}>NEED MAINTENANCE SUPPORT?</span>
                  <strong>Let&apos;s plan your AMC.</strong>
                  <Link href={links.contact}>
                    Talk to our team <span>↗</span>
                  </Link>
                </div>
              </div>

              <div className={styles.quickFacts}>
                <div className={styles.quickFactsTitle}>QUICK FACTS</div>
                <ul>
                  <li><strong>8 min</strong><span>Read time</span></li>
                  <li><strong>10</strong><span>Sections</span></li>
                  <li><strong>5</strong><span>FAQs</span></li>
                </ul>
              </div>
            </aside>

            <article className={styles.article}>
              <div className={styles.articleLead}>
                <span className={styles.dropCap}>C</span>
                <p>
                  Commercial kitchens are busy environments where food preparation,
                  ingredient storage and waste handling happen every day. A planned
                  maintenance approach helps businesses stay alert to pest activity
                  before a small concern becomes a larger operational issue.
                </p>
              </div>

              <section id="introduction" className={styles.contentSection}>
                <SectionHeading eyebrow="01 — THE IMPORTANCE">
                  Why Pest Control Is Important for Commercial Kitchens
                </SectionHeading>
                <p>
                  Commercial kitchens are among the most sensitive environments when it
                  comes to hygiene, cleanliness and food safety. Restaurants, hotels,
                  cafes, catering facilities and food processing units handle food
                  ingredients, cooking equipment and waste every day. These conditions
                  can attract pests such as cockroaches, rodents, flies, ants and other insects.
                </p>
                <p>
                  A minor pest problem can quickly become a serious operational issue,
                  affecting food quality, customer confidence, workplace hygiene and
                  business reputation.
                </p>

                <div className={styles.statRow}>
                  {[
                    ["01", "Prevention", "Scheduled inspections catch issues early"],
                    ["02", "Hygiene", "Cleaner prep & storage environments"],
                    ["03", "Compliance", "Support food-safety expectations"],
                  ].map(([n, t, d]) => (
                    <div key={n} className={styles.statCard}>
                      <span>{n}</span>
                      <strong>{t}</strong>
                      <small>{d}</small>
                    </div>
                  ))}
                </div>

                <p>
                  Regular pest control is therefore an important part of maintaining a
                  safe and hygienic commercial kitchen. Instead of waiting until pest
                  problems become serious, businesses can adopt an Annual Maintenance
                  Contract (AMC) approach to schedule preventive pest management and
                  regular inspections.
                </p>
                <p>
                  <strong>Liaison Bank</strong> provides AMC solutions designed to help
                  businesses manage recurring maintenance requirements, including
                  professional pest control services for commercial establishments.
                  Explore{" "}
                  <RelatedLink href={links.amc}>AMC maintenance services</RelatedLink>.
                </p>

                <div className={styles.imageGallery}>
                  {[
                    ["/images/pest-control-for-commercial-kitchens1.jpg", "Technician inspecting commercial kitchen cabinets for pests"],
                    ["/images/pest-control-for-commercial-kitchens2.jpg", "Detailed pest control check under commercial kitchen sinks"],
                    ["/images/pest-control-for-commercial-kitchens3.jpg", "Clean and hygienic commercial kitchen operations"],
                  ].map(([src, alt]) => (
                    <div className={styles.galleryItem} key={src}>
                      <Image
                        src={src}
                        alt={alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className={styles.galleryImage}
                      />
                    </div>
                  ))}
                </div>
              </section>

              <section id="common-pests" className={styles.contentSection}>
                <SectionHeading eyebrow="02 — KNOW THE RISKS">
                  Common Pest Problems in Commercial Kitchens
                </SectionHeading>
                <p>
                  Commercial kitchens can experience different types of pest infestations
                  depending on food storage, waste disposal, drainage conditions and cleaning practices.
                </p>
                <div className={styles.pestGrid}>
                  {[
                    ["Cockroach Infestation", "Cockroaches commonly hide in kitchen cabinets, drainage areas, equipment spaces and dark corners. They can contaminate food preparation surfaces and storage areas.", "01"],
                    ["Rodent Problems", "Rats and mice can damage food packaging, electrical wiring, storage materials and other kitchen infrastructure. Rodent control is essential for maintaining a hygienic commercial environment.", "02"],
                    ["Houseflies and Fruit Flies", "Flies are commonly attracted to uncovered food, organic waste and improperly maintained drainage systems. They can spread contamination between waste areas and food preparation spaces.", "03"],
                    ["Ant Infestation", "Ants are attracted to food particles, sugar, spills and improperly stored ingredients. Regular monitoring helps identify and control their entry points.", "04"],
                  ].map(([title, body, number]) => (
                    <div className={styles.pestCard} key={title}>
                      <span className={styles.pestNum}>{number}</span>
                      <h3>{title}</h3>
                      <p>{body}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section id="why-amc" className={styles.contentSection}>
                <SectionHeading eyebrow="03 — A PLANNED APPROACH">
                  Why Commercial Kitchens Need Pest Control AMC
                </SectionHeading>
                <p>
                  One-time pest control treatment may help address an immediate infestation,
                  but commercial kitchens require continuous attention because pest activity can return.
                </p>
                <p>A Pest Control AMC helps businesses establish a planned maintenance schedule.</p>
                <div className={styles.benefitList}>
                  {[
                    ["Preventive Pest Management", "Regular inspections help identify pest activity before it becomes a major problem."],
                    ["Improved Kitchen Hygiene", "Scheduled treatments support cleaner food preparation and storage environments."],
                    ["Rodent Monitoring", "Helps identify rodent movement, entry points and potential damage."],
                    ["Reduced Business Disruption", "Planned maintenance helps avoid unexpected pest-related interruptions."],
                    ["Long-Term Maintenance Planning", "Businesses can manage recurring pest control requirements through scheduled services."],
                    ["Professional Support", "Access to maintenance assistance and service records."],
                  ].map(([title, body], i) => (
                    <div className={styles.benefit} key={title}>
                      <span>{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        <h3>{title}</h3>
                        <p>{body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section id="services" className={styles.contentSection}>
                <SectionHeading eyebrow="04 — SERVICE COVERAGE">
                  Pest Control AMC Services for Commercial Kitchens
                </SectionHeading>
                <p>
                  A structured pest control maintenance program can include the following
                  activities, depending on the site assessment and service requirements.
                </p>
                <div className={styles.serviceTableWrap}>
                  <table className={styles.serviceTable}>
                    <thead>
                      <tr>
                        <th>Service</th>
                        <th>Purpose</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["Cockroach Control", "Manage cockroach activity in kitchen areas"],
                        ["Rodent Control", "Monitor and control rats and mice"],
                        ["Ant Control", "Address ant infestation and entry points"],
                        ["Fly Control", "Reduce fly activity around food and waste areas"],
                        ["Drainage Area Inspection", "Identify pest-attracting conditions"],
                        ["Preventive Treatment", "Reduce the likelihood of recurring infestation"],
                        ["Scheduled Monitoring", "Review pest activity during maintenance visits"],
                      ].map(([service, purpose]) => (
                        <tr key={service}>
                          <td>{service}</td>
                          <td>{purpose}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className={styles.notice}>
                  <span>!</span>
                  <p>
                    All pest management treatments should be selected according to site
                    conditions, product instructions and applicable food-safety requirements.
                    Food preparation surfaces and ingredients must be protected during treatment.
                  </p>
                </div>
                <p>
                  View our{" "}
                  <RelatedLink href={links.pest}>Pest Control AMC Services</RelatedLink> to
                  learn more about the maintenance offering.
                </p>
              </section>

              <section id="industries" className={styles.contentSection}>
                <SectionHeading eyebrow="05 — INDUSTRIES WE SUPPORT">
                  Industries That Require Commercial Kitchen Pest Control
                </SectionHeading>
                <p>
                  Pest management is important across different businesses that prepare,
                  process, store or serve food.
                </p>
                <div className={styles.industryList}>
                  {[
                    ["01", "Restaurants and Dining Facilities", "Restaurants experience regular food preparation, ingredient storage and waste generation. Preventive pest control helps maintain cleaner kitchen environments.", "RELATED SERVICE", links.restaurant, "Restaurant maintenance solutions"],
                    ["02", "Hotels and Resorts", "Hotels operate multiple food preparation and service areas, including restaurants, banquet kitchens and room-service facilities. Regular pest monitoring supports consistent hygiene standards.", "RELATED INDUSTRY", links.hospitality, "Hospitality Industry Solutions"],
                    ["03", "Cafes and Coffee Shops", "Cafes handle beverages, bakery products, dairy items and other food ingredients. Pest management helps protect storage and preparation areas.", null, null, null],
                    ["04", "Bakeries and Sweet Shops", "Sugar, flour, dairy products and other ingredients can attract insects and rodents. Regular pest inspections help protect ingredients and finished products.", null, null, null],
                    ["05", "Catering and Banquet Facilities", "Large-scale food preparation and temporary catering operations require proper pest management planning, particularly around storage, waste handling and preparation areas.", null, null, null],
                    ["06", "Food Processing Units", "Food manufacturing and processing facilities require systematic pest monitoring to protect raw materials, production areas and finished goods.", "RELATED INDUSTRY", links.food, "Food & Beverage Industry Solutions"],
                  ].map(([n, title, body, smallLabel, href, linkText]) => (
                    <div key={n}>
                      <span>{n}</span>
                      <div>
                        <h3>{title}</h3>
                        <p>{body}</p>
                        {smallLabel && (
                          <>
                            <small>{smallLabel}</small>
                            <RelatedLink href={href}>{linkText}</RelatedLink>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section id="approach" className={styles.contentSection}>
                <SectionHeading eyebrow="06 — HOW WE WORK">
                  How Liaison Bank&apos;s AMC Approach Helps Businesses
                </SectionHeading>
                <p>
                  Liaison Bank aims to simplify recurring maintenance requirements for
                  commercial establishments through structured AMC solutions.
                </p>
                <div className={styles.process}>
                  {[
                    ["01", "Site Assessment", "Understand the kitchen layout, pest activity and maintenance requirements."],
                    ["02", "AMC Planning", "Prepare a suitable pest control maintenance schedule."],
                    ["03", "Scheduled Maintenance", "Conduct planned pest control visits and monitoring."],
                    ["04", "Reports and Support", "Maintain service records and provide ongoing maintenance assistance."],
                  ].map(([n, title, body]) => (
                    <div key={n}>
                      <span>{n}</span>
                      <div>
                        <h3>{title}</h3>
                        <p>{body}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <p>
                  Our objective is to help business owners focus on their operations while
                  recurring maintenance requirements are managed through a planned service approach.
                </p>
              </section>

              <section id="prevention" className={styles.contentSection}>
                <SectionHeading eyebrow="07 — EVERYDAY PRACTICES">
                  Tips to Reduce Pest Problems in Commercial Kitchens
                </SectionHeading>
                <p>
                  Along with professional pest control services, businesses should follow
                  basic preventive practices:
                </p>
                <ul className={styles.checkList}>
                  {[
                    "Keep food ingredients in sealed containers.",
                    "Clean cooking equipment and preparation surfaces regularly.",
                    "Dispose of food waste in covered bins.",
                    "Avoid stagnant water and moisture accumulation.",
                    "Maintain drainage systems.",
                    "Seal visible cracks and gaps where pests may enter.",
                    "Inspect food storage areas regularly.",
                    "Schedule professional pest control inspections.",
                  ].map((item) => (
                    <li key={item}>
                      <span>✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section id="why-liaison-bank" className={styles.contentSection}>
                <SectionHeading eyebrow="08 — YOUR SERVICE PARTNER">
                  Why Choose Liaison Bank for Pest Control AMC?
                </SectionHeading>
                <p>
                  Liaison Bank supports commercial establishments with maintenance and
                  licensing-related services through a structured service approach.
                </p>
                <div className={styles.whyGrid}>
                  {[
                    ["01", "Planned AMC maintenance services"],
                    ["02", "Support for recurring pest control requirements"],
                    ["03", "Commercial property maintenance solutions"],
                    ["04", "Service coordination and scheduled visits"],
                    ["05", "Support across multiple business sectors"],
                    ["06", "A single service partner for multiple maintenance requirements"],
                  ].map(([n, label]) => (
                    <div key={n}>
                      <span>{n}</span>
                      <strong>{label}</strong>
                    </div>
                  ))}
                </div>
                <p>
                  In addition to pest control, businesses can explore other AMC services:
                  <RelatedLink href={links.fire}> Fire Extinguisher Refilling</RelatedLink>,
                  <RelatedLink href={links.water}> Water Tank Cleaning</RelatedLink> and
                  <RelatedLink href={links.electrical}> Electrical Audit Certificate AMC</RelatedLink>.
                </p>
              </section>

              <section id="faqs" className={styles.contentSection}>
                <SectionHeading eyebrow="09 — QUICK ANSWERS">
                  Frequently Asked Questions
                </SectionHeading>
                <div className={styles.faqList}>
                  {faqs.map(({ q, a }, index) => (
                    <details className={styles.faq} key={q} open={index === 0}>
                      <summary>
                        <span>{q}</span>
                        <b>+</b>
                      </summary>
                      <p>{a}</p>
                    </details>
                  ))}
                </div>
              </section>

              <section id="conclusion" className={styles.contentSection}>
                <SectionHeading eyebrow="10 — THE TAKEAWAY">
                  Maintain a Cleaner and More Hygienic Commercial Kitchen
                </SectionHeading>
                <div className={styles.pullQuote}>
                  <p>
                    Pest control should be treated as an ongoing maintenance responsibility
                    rather than an occasional corrective activity.
                  </p>
                </div>
                <p>
                  Regular inspections, preventive treatments and proper kitchen hygiene
                  practices can help businesses reduce pest-related risks.
                </p>
                <p>
                  With a planned Pest Control AMC, restaurants, hotels, cafes and other
                  food businesses can manage recurring pest management requirements more effectively.
                </p>
                <p>
                  <strong>
                    Choose Liaison Bank as your partner for planned AMC and commercial
                    maintenance services.
                  </strong>
                </p>
              </section>

              <div className={styles.articleEnd}>
                <span>END OF ARTICLE</span>
                <div />
                <span>SHARE • LEARN • MAINTAIN</span>
              </div>
            </article>
          </div>

          {/* ─── CTA ──────────────────────────────────────────── */}
          <section className={styles.cta}>
            <div className={styles.ctaPattern} />
            <div className={styles.ctaGlow} aria-hidden="true" />
            <div className={styles.ctaCopy}>
              <span className={styles.kickerLight}>LIAISON BANK • AMC SOLUTIONS</span>
              <h2>
                Keep your business running.{" "}
                <em>We&apos;ll help manage the maintenance.</em>
              </h2>
              <p>
                Explore planned maintenance solutions for commercial, residential and
                industrial properties.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <Link href={links.amc} className={styles.primaryButton}>
                Explore AMC Services <span>↗</span>
              </Link>
              <Link href={links.contact} className={styles.secondaryButton}>
                Contact Liaison Bank
              </Link>
            </div>
          </section>

          <footer className={styles.articleFooter}>
            <Link href="/articles" className={styles.backLink}>
              ← Back to all articles
            </Link>
            {/* <span>© {new Date().getFullYear()} Liaison Bank. All rights reserved.</span> */}
          </footer>
        </div>
      </main>
    </>
  );
}