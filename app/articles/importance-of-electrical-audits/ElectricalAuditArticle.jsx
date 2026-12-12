"use client";

import React, { useEffect, useRef, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import styles from "../pest-control-commercial-kitchens/page.module.scss"; // or your CSS module path

/* ─── Data ─── */
const TOC_ITEMS = [
  { id: "introduction", label: "Introduction" },
  { id: "what-is-electrical-audit", label: "What Is an Electrical Audit?" },
  { id: "why-include-in-amc", label: "Why Audits Belong in AMC" },
  { id: "key-components", label: "Key Components of an Audit" },
  { id: "industries", label: "Industries That Need Audits" },
  { id: "how-amc-works", label: "How Electrical Audit AMC Works" },
  { id: "benefits", label: "Benefits of Audit AMC" },
  { id: "why-liaison-bank", label: "Why Choose Liaison Bank" },
  { id: "tips", label: "Electrical Safety Tips" },
  { id: "faq", label: "FAQ" },
  { id: "conclusion", label: "Conclusion" },
];

const AUDIT_COMPONENTS = [
  {
    title: "Electrical Panel Inspection",
    purpose: "Assess panels, connections and distribution systems",
  },
  {
    title: "Wiring Inspection",
    purpose: "Identify damaged wiring and insulation issues",
  },
  {
    title: "Load Assessment",
    purpose: "Evaluate electrical load distribution",
  },
  {
    title: "Earthing Inspection",
    purpose: "Check grounding arrangements",
  },
  {
    title: "Circuit Breaker Inspection",
    purpose: "Assess protective devices",
  },
  {
    title: "Thermal Inspection",
    purpose: "Identify abnormal heat patterns using thermal imaging",
  },
  {
    title: "Electrical Equipment Inspection",
    purpose: "Assess the condition of electrical installations",
  },
  {
    title: "Safety Recommendations",
    purpose: "Identify corrective maintenance requirements",
  },
];

const INDUSTRIES = [
  {
    num: "01",
    title: "Commercial Buildings & Offices",
    desc: "Commercial buildings depend on electrical systems for lighting, lifts, air conditioning, computers and other infrastructure. Regular electrical inspections help identify potential issues and maintain reliable operations.",
  },
  {
    num: "02",
    title: "Hotels & Resorts",
    desc: "Hotels operate multiple electrical systems, including guest-room equipment, kitchens, elevators, lighting and HVAC infrastructure. Planned electrical maintenance supports uninterrupted hospitality operations.",
    link: { text: "Hospitality Industry Solutions", href: "/industries/hospitality" },
  },
  {
    num: "03",
    title: "Restaurants & Food Businesses",
    desc: "Restaurants depend on electrical equipment such as refrigerators, freezers, exhaust systems, ovens, cooking equipment and air conditioning. Electrical audits help identify potential issues that could interrupt kitchen operations.",
    link: { text: "Food & Beverage Industry Solutions", href: "/industries/food-beverage" },
  },
  {
    num: "04",
    title: "Manufacturing & Industrial Units",
    desc: "Industrial facilities use machinery, motors, electrical distribution panels and high-load equipment. Electrical audits help assess infrastructure and identify maintenance requirements.",
  },
  {
    num: "05",
    title: "Hospitals & Healthcare Facilities",
    desc: "Hospitals depend on reliable electrical infrastructure for lighting, medical equipment, ventilation and essential operations. Regular inspections are crucial for identifying risks and supporting operational reliability.",
  },
  {
    num: "06",
    title: "Shopping Malls & Retail Establishments",
    desc: "Shopping centres operate lighting, escalators, elevators, air conditioning, display systems and multiple electrical installations. Scheduled inspections help maintain electrical infrastructure across different areas.",
  },
];

const BENEFITS = [
  {
    title: "Preventive Maintenance",
    desc: "Identify potential electrical problems before they become major issues.",
  },
  {
    title: "Improved Reliability",
    desc: "Support the dependable operation of electrical infrastructure.",
  },
  {
    title: "Safety Focused",
    desc: "Identify electrical hazards and recommend appropriate corrective measures.",
  },
  {
    title: "Reduced Downtime",
    desc: "Plan maintenance activities to minimize operational interruptions.",
  },
  {
    title: "Long-Term Support",
    desc: "Maintain a structured maintenance schedule.",
  },
  {
    title: "Dedicated Support Team",
    desc: "Coordinate recurring inspection and maintenance requirements.",
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Site Assessment",
    desc: "Evaluate the property's electrical infrastructure, equipment and maintenance requirements.",
  },
  {
    num: "02",
    title: "AMC Planning",
    desc: "Develop a suitable inspection and maintenance schedule according to the property's requirements.",
  },
  {
    num: "03",
    title: "Scheduled Maintenance",
    desc: "Coordinate planned inspections, electrical checks and preventive maintenance activities.",
  },
  {
    num: "04",
    title: "Reports & Support",
    desc: "Maintain inspection records, communicate observations and coordinate recommended corrective actions.",
  },
];

const SAFETY_TIPS = [
  "Avoid overloading electrical sockets and circuits.",
  "Inspect electrical panels periodically.",
  "Replace damaged cables and wiring.",
  "Keep electrical panels accessible and properly labelled.",
  "Maintain appropriate earthing arrangements.",
  "Avoid unauthorized electrical modifications.",
  "Keep electrical equipment away from water and moisture.",
  "Ensure electrical maintenance is handled by qualified professionals.",
  "Maintain records of electrical inspections and corrective work.",
];

const FAQS = [
  {
    q: "What is the purpose of an electrical audit?",
    a: "An electrical audit evaluates the condition, safety and performance of electrical installations. It helps identify potential hazards, equipment issues and maintenance requirements.",
  },
  {
    q: "Why should electrical audits be included in AMC?",
    a: "Including electrical audits in AMC helps businesses follow a planned inspection and maintenance schedule instead of depending only on breakdown-based repairs.",
  },
  {
    q: "Which businesses need electrical safety audits?",
    a: "Offices, factories, hotels, restaurants, hospitals, shopping malls, warehouses, commercial buildings and industrial establishments can benefit from electrical audits.",
  },
  {
    q: "How often should an electrical audit be conducted?",
    a: "The frequency depends on the property's electrical infrastructure, operational requirements, applicable regulations and risk assessment. A qualified electrical professional can recommend an appropriate schedule.",
  },
  {
    q: "What is thermal imaging in electrical audits?",
    a: "Thermal imaging uses specialized cameras to identify abnormal temperature patterns in electrical components. It can help identify potential overheating issues without direct physical contact.",
  },
  {
    q: "Does Liaison Bank provide electrical audit AMC services?",
    a: "Liaison Bank offers AMC solutions for recurring maintenance requirements, including electrical audit and maintenance coordination. Businesses can contact the team to discuss their property and service requirements.",
  },
];

/* ─── Component ─── */
export default function ElectricalAuditArticle() {
  const [activeToc, setActiveToc] = useState("introduction");
  const [readingProgress, setReadingProgress] = useState(0);
  const contentRef = useRef(null);

  /* Reading progress + TOC active section */
  useEffect(() => {
    const handleScroll = () => {
      const el = contentRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      setReadingProgress(total > 0 ? (scrolled / total) * 100 : 0);

      const sections = el.querySelectorAll("[data-section]");
      let current = "introduction";
      sections.forEach((section) => {
        const top = section.getBoundingClientRect().top;
        if (top < 120) current = section.id;
      });
      setActiveToc(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <Head>
        <title>Importance of Electrical Audits in AMC | Liaison Bank</title>
        <meta
          name="description"
          content="Discover why regular electrical audits are essential for commercial and industrial properties. Explore electrical audit AMC services for safety, preventive maintenance and reliable operations."
        />
        <link rel="canonical" href="https://liaisonbank.com/articles/importance-of-electrical-audits" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: "Importance of Electrical Audits in AMC: Ensuring Safety, Reliability and Business Continuity",
              description:
                "Discover why regular electrical audits are essential for commercial and industrial properties. Explore electrical audit AMC services for safety, preventive maintenance and reliable operations.",
              author: { "@type": "Organization", name: "Liaison Bank" },
              publisher: { "@type": "Organization", name: "Liaison Bank" },
              image: "/images/electrical-audit-hero.jpg",
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://liaisonbank.com/" },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Articles",
                  item: "https://liaisonbank.com/articles",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: "Importance of Electrical Audits in AMC",
                  item: "https://liaisonbank.com/articles/importance-of-electrical-audits",
                },
              ],
            }),
          }}
        />
      </Head>

      <div className={styles.amcArticles}>
        {/* Reading progress */}
        <div className={styles.progressBar}>
          <span style={{ transform: `scaleX(${readingProgress / 100})` }} />
        </div>

        <div className={styles.topLine} />

        <div className={styles.shell}>
          {/* Breadcrumb */}
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/articles">Articles</Link>
            <span>/</span>
            <span>Importance of Electrical Audits in AMC</span>
          </nav>

          {/* Hero */}
          <header className={styles.hero}>
            <div className={styles.heroCopy}>
              <div className={styles.kicker}>
                <span />
                ELECTRICAL MAINTENANCE
              </div>
              <h1>
                Importance of <em>Electrical Audits</em> in AMC
              </h1>
              <p className={styles.heroSubtitle}>
                Ensuring Safety, Reliability and Business Continuity
              </p>
              <p className={styles.heroIntro}>
                Discover why regular electrical audits are essential for commercial and
                industrial properties. Learn how electrical audit AMC services support safety,
                preventive maintenance and reliable operations.
              </p>
              <div className={styles.heroMeta}>
                <div className={styles.brandMark}>LB</div>
                <div>
                  <strong>Liaison Bank</strong>
                  <small>Expert Editorial Team</small>
                </div>
                <i />
                <span className={styles.readTime}>8 MIN READ</span>
                <span className={styles.metaTag}>AMC</span>
              </div>
            </div>

            <div className={styles.heroVisual}>
              <div className={styles.heroFrameAccent} />
              <div className={styles.imageFrame}>
                <Image
                  src="/images/electrical-audit-article.jpg"
                  alt="Electrical safety audit and thermal inspection of commercial electrical panels"
                  fill
                  priority
                  className={styles.heroImage}
                  sizes="(max-width: 680px) 100vw, 50vw"
                />
                <div className={styles.imageOverlay} />
                <div className={styles.imageLabel}>
                  <span />
                  ELECTRICAL AUDIT · AMC
                </div>
              </div>
              <div className={styles.heroChip}>
                <span>SAFETY FIRST</span>
                <strong>Preventive Maintenance</strong>
              </div>
              <div className={styles.heroNote}>
                <span>✓</span>
                <div>
                  <strong>Planned Inspections</strong>
                  <small>Reduce downtime & risks</small>
                </div>
              </div>
            </div>
            <div className={styles.heroOrb} />
          </header>

          {/* Article layout */}
          <div className={styles.articleLayout}>
            {/* Sidebar */}
            <aside className={styles.sidebar}>
              <div className={styles.tocCard}>
                <div className={styles.tocTitle}>
                  <span>CONTENTS</span>
                  <span className={styles.tocIcon}>≡</span>
                </div>
                <ol>
                  {TOC_ITEMS.map((item, idx) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className={activeToc === item.id ? styles.tocActive : ""}
                        onClick={(e) => {
                          e.preventDefault();
                          document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
                        }}
                      >
                        <span className={styles.tocNum}>
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className={styles.tocLabel}>{item.label}</span>
                        <span className={styles.tocBullet} />
                      </a>
                    </li>
                  ))}
                </ol>
              </div>

              <div className={styles.sidebarCta}>
                <span className={styles.miniLabel}>NEED AN ELECTRICAL AUDIT?</span>
                <strong>Get AMC Support</strong>
                <Link href="/services/electrical-audit" className={styles.inlineLink}>
                  Electrical Audit AMC Services <span>→</span>
                </Link>
              </div>

              <div className={styles.quickFacts}>
                <div className={styles.quickFactsTitle}>QUICK FACTS</div>
                <ul>
                  <li>
                    <strong>8+</strong>
                    <span>Audit Components</span>
                  </li>
                  <li>
                    <strong>6</strong>
                    <span>Industries Covered</span>
                  </li>
                  <li>
                    <strong>24/7</strong>
                    <span>Support Available</span>
                  </li>
                </ul>
              </div>
            </aside>

            {/* Article body */}
            <article className={styles.article} ref={contentRef}>
              {/* Lead */}
              <div className={styles.articleLead}>
                <span className={styles.dropCap}>E</span>
                <p>
                  Electricity is essential for the daily operations of almost every business. From
                  lighting and air conditioning to machinery, production equipment, computers and
                  electrical panels, businesses depend on reliable electrical infrastructure to
                  operate efficiently.
                </p>
              </div>

              {/* 1. Introduction */}
              <section
                id="introduction"
                data-section
                className={styles.contentSection}
              >
                <div className={styles.sectionHeading}>
                  <span>01 — INTRODUCTION</span>
                  <h2>Why Electrical Audits Are Important for Businesses</h2>
                </div>
                <p>
                  Electrical systems can develop problems over time due to continuous usage,
                  ageing equipment, loose connections, overloaded circuits, damaged wiring and
                  inadequate maintenance. These issues may lead to unexpected equipment failures,
                  power interruptions, overheating and electrical fire hazards.
                </p>
                <p>
                  This is why regular electrical audits are an important part of an{" "}
                  <Link href="/services/amc" className={styles.inlineLink}>
                    Annual Maintenance Contract (AMC)
                  </Link>
                  . Electrical audits help businesses assess the condition of their electrical
                  infrastructure, identify potential risks and plan preventive maintenance
                  activities.
                </p>
                <p>
                  <Link href="/" className={styles.inlineLink}>
                    Liaison Bank
                  </Link>{" "}
                  provides AMC solutions to help commercial and industrial establishments manage
                  recurring maintenance requirements through planned inspections, maintenance
                  coordination and ongoing support.
                </p>

                <div className={styles.statRow}>
                  <div className={styles.statCard}>
                    <span>PREVENTIVE</span>
                    <strong>Reduce Fire Hazards</strong>
                    <small>Early identification of overheating and faulty wiring.</small>
                  </div>
                  <div className={styles.statCard}>
                    <span>RELIABILITY</span>
                    <strong>Fewer Breakdowns</strong>
                    <small>Planned maintenance extends equipment life.</small>
                  </div>
                  <div className={styles.statCard}>
                    <span>COMPLIANCE</span>
                    <strong>Safety First</strong>
                    <small>Meet electrical safety standards with expert audits.</small>
                  </div>
                </div>
              </section>

              {/* 2. What Is an Electrical Audit */}
              <section
                id="what-is-electrical-audit"
                data-section
                className={styles.contentSection}
              >
                <div className={styles.sectionHeading}>
                  <span>02 — DEFINITION</span>
                  <h2>What Is an Electrical Audit?</h2>
                </div>
                <p>
                  An electrical audit is a systematic inspection and assessment of an electrical
                  installation to evaluate its condition, operational safety, performance and
                  maintenance requirements.
                </p>
                <p>Depending on the property and scope of work, an electrical audit may include:</p>
                <ul className={styles.checkList}>
                  <li>
                    <span>✓</span> Inspection of electrical distribution panels
                  </li>
                  <li>
                    <span>✓</span> Assessment of electrical wiring and connections
                  </li>
                  <li>
                    <span>✓</span> Checking circuit breakers and protective devices
                  </li>
                  <li>
                    <span>✓</span> Electrical load assessment
                  </li>
                  <li>
                    <span>✓</span> Inspection of earthing and grounding systems
                  </li>
                  <li>
                    <span>✓</span> Identification of overheating and abnormal conditions
                  </li>
                  <li>
                    <span>✓</span> Assessment of electrical equipment and installations
                  </li>
                  <li>
                    <span>✓</span> Review of maintenance records and safety arrangements
                  </li>
                </ul>
                <div className={styles.notice}>
                  <span>i</span>
                  <p>
                    The purpose is to identify potential electrical problems and recommend
                    corrective or preventive measures before they escalate.
                  </p>
                </div>
              </section>

              {/* 3. Why Audits in AMC */}
              <section
                id="why-include-in-amc"
                data-section
                className={styles.contentSection}
              >
                <div className={styles.sectionHeading}>
                  <span>03 — AMC INTEGRATION</span>
                  <h2>Why Electrical Audits Should Be Included in AMC</h2>
                </div>
                <p>
                  A one-time electrical inspection may identify existing issues, but electrical
                  infrastructure requires continuous monitoring and maintenance. An electrical
                  audit AMC helps businesses establish a planned approach to electrical system
                  maintenance.
                </p>

                <div className={styles.benefitList}>
                  <div className={styles.benefit}>
                    <span>01</span>
                    <div>
                      <h3>Early Identification of Electrical Problems</h3>
                      <p>
                        Loose connections, damaged insulation and overloaded circuits can create
                        operational and safety risks. Regular inspections catch these early.
                      </p>
                    </div>
                  </div>
                  <div className={styles.benefit}>
                    <span>02</span>
                    <div>
                      <h3>Prevention of Electrical Fire Hazards</h3>
                      <p>
                        Electrical faults, overheating and improper installations increase fire
                        risks. Audits identify hazards and recommend corrective actions.{" "}
                        <Link href="/services/fire-safety-amc" className={styles.inlineLink}>
                          Fire Safety AMC Services
                        </Link>{" "}
                        can further reduce risks.
                      </p>
                    </div>
                  </div>
                  <div className={styles.benefit}>
                    <span>03</span>
                    <div>
                      <h3>Improved Equipment Reliability</h3>
                      <p>
                        Well-maintained connections, protective devices and distribution systems
                        reduce unexpected equipment breakdowns.
                      </p>
                    </div>
                  </div>
                  <div className={styles.benefit}>
                    <span>04</span>
                    <div>
                      <h3>Better Electrical Load Management</h3>
                      <p>
                        Load assessments help businesses understand power consumption patterns and
                        identify overloading conditions.
                      </p>
                    </div>
                  </div>
                  <div className={styles.benefit}>
                    <span>05</span>
                    <div>
                      <h3>Reduced Operational Interruptions</h3>
                      <p>
                        Identifying issues early lets you plan maintenance and reduce unexpected
                        disruptions to operations.
                      </p>
                    </div>
                  </div>
                  <div className={styles.benefit}>
                    <span>06</span>
                    <div>
                      <h3>Long-Term Maintenance Planning</h3>
                      <p>
                        An AMC-based approach allows you to schedule inspections, track maintenance
                        requirements and plan corrective actions.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* 4. Key Components */}
              <section
                id="key-components"
                data-section
                className={styles.contentSection}
              >
                <div className={styles.sectionHeading}>
                  <span>04 — AUDIT SCOPE</span>
                  <h2>Key Components of an Electrical Safety Audit</h2>
                </div>
                <p>
                  An electrical audit generally covers different parts of a property's electrical
                  infrastructure.
                </p>
                <div className={styles.serviceTableWrap}>
                  <table className={styles.serviceTable}>
                    <thead>
                      <tr>
                        <th>Audit Component</th>
                        <th>Purpose</th>
                      </tr>
                    </thead>
                    <tbody>
                      {AUDIT_COMPONENTS.map((item, i) => (
                        <tr key={i}>
                          <td>{item.title}</td>
                          <td>{item.purpose}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className={styles.notice}>
                  <span>i</span>
                  <p>
                    The exact scope depends on the type of property, electrical installation and
                    applicable technical standards.
                  </p>
                </div>
              </section>

              {/* 5. Industries */}
              <section id="industries" data-section className={styles.contentSection}>
                <div className={styles.sectionHeading}>
                  <span>05 — INDUSTRIES</span>
                  <h2>Industries That Require Regular Electrical Audits</h2>
                </div>
                <p>
                  Electrical audits are important for businesses across commercial, industrial,
                  hospitality and healthcare sectors.
                </p>
                <div className={styles.industryList}>
                  {INDUSTRIES.map((item) => (
                    <div key={item.num}>
                      <span>{item.num}</span>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.desc}</p>
                        {item.link && (
                          <>
                            <small>RELATED INDUSTRY</small>
                            <Link href={item.link.href} className={styles.inlineLink}>
                              {item.link.text} <span>→</span>
                            </Link>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 6. How AMC Works */}
              <section
                id="how-amc-works"
                data-section
                className={styles.contentSection}
              >
                <div className={styles.sectionHeading}>
                  <span>06 — PROCESS</span>
                  <h2>How Electrical Audit AMC Works</h2>
                </div>
                <p>
                  A structured electrical maintenance program helps businesses monitor their
                  electrical infrastructure through planned activities. Liaison Bank follows a
                  systematic AMC approach.
                </p>
                <div className={styles.process}>
                  {PROCESS_STEPS.map((step) => (
                    <div key={step.num}>
                      <span>{step.num}</span>
                      <div>
                        <h3>{step.title}</h3>
                        <p>{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 7. Benefits */}
              <section id="benefits" data-section className={styles.contentSection}>
                <div className={styles.sectionHeading}>
                  <span>07 — BENEFITS</span>
                  <h2>Benefits of Choosing Electrical Audit AMC</h2>
                </div>
                <p>
                  Businesses can benefit from a planned electrical maintenance approach in several
                  ways.
                </p>
                <div className={styles.pestGrid}>
                  {BENEFITS.map((b, i) => (
                    <div className={styles.pestCard} key={i}>
                      <span className={styles.pestNum}>{String(i + 1).padStart(2, "0")}</span>
                      <h3>{b.title}</h3>
                      <p>{b.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 8. Why Liaison Bank */}
              <section
                id="why-liaison-bank"
                data-section
                className={styles.contentSection}
              >
                <div className={styles.sectionHeading}>
                  <span>08 — WHY LIAISON BANK</span>
                  <h2>Why Choose Liaison Bank for Electrical Audit AMC?</h2>
                </div>
                <p>
                  Managing multiple maintenance requirements can become challenging for business
                  owners, facility managers and property operators. Liaison Bank simplifies
                  recurring maintenance requirements through structured AMC solutions.
                </p>

                <div className={styles.whyGrid}>
                  {[
                    "Electrical audit and maintenance coordination",
                    "Planned inspection schedules",
                    "Preventive maintenance support",
                    "Commercial & industrial property requirements",
                    "Maintenance reporting and service coordination",
                    "Support across multiple maintenance categories",
                  ].map((item, i) => (
                    <div key={i}>
                      <span>✓</span>
                      <strong>{item}</strong>
                    </div>
                  ))}
                </div>

                <div className={styles.pullQuote}>
                  <p>
                    Along with electrical maintenance, businesses can explore other AMC services
                    including Fire Extinguisher Refilling, Fire Audit Certificate AMC, Pest Control
                    AMC, Water Tank Cleaning AMC and License Renewal AMC.
                  </p>
                </div>

                <div className={styles.relatedServices}>
                  <small
                    style={{
                      display: "block",
                      marginBottom: 12,
                      color: "var(--accent-3)",
                      fontSize: 8,
                      fontWeight: 850,
                      letterSpacing: 1.2,
                    }}
                  >
                    RELATED AMC SERVICES
                  </small>
                  {[
                    { label: "Fire Extinguisher Refilling", href: "/services/fire-extinguisher-refilling" },
                    { label: "Fire Audit Certificate AMC", href: "/services/fire-audit-amc" },
                    { label: "Pest Control AMC", href: "/services/pest-control-amc" },
                    { label: "Water Tank Cleaning AMC", href: "/services/water-tank-cleaning-amc" },
                    { label: "License Renewal AMC", href: "/services/license-renewal-amc" },
                  ].map((s, i) => (
                    <Link key={i} href={s.href} className={styles.inlineLink} style={{ display: "block", marginBottom: 6 }}>
                      {s.label}
                    </Link>
                  ))}
                </div>
              </section>

              {/* 9. Tips */}
              <section id="tips" data-section className={styles.contentSection}>
                <div className={styles.sectionHeading}>
                  <span>09 — SAFETY TIPS</span>
                  <h2>Tips to Maintain Electrical Safety in Commercial Properties</h2>
                </div>
                <p>
                  Apart from scheduled electrical audits, businesses should follow basic
                  electrical maintenance practices.
                </p>
                <ul className={styles.checkList}>
                  {SAFETY_TIPS.map((tip, i) => (
                    <li key={i}>
                      <span>✓</span> {tip}
                    </li>
                  ))}
                </ul>
              </section>

              {/* 10. FAQ */}
              <section id="faq" data-section className={styles.contentSection}>
                <div className={styles.sectionHeading}>
                  <span>10 — FAQ</span>
                  <h2>Frequently Asked Questions</h2>
                </div>
                <div className={styles.faqList}>
                  {FAQS.map((faq, i) => (
                    <details className={styles.faq} key={i}>
                      <summary>
                        {faq.q} <b>+</b>
                      </summary>
                      <p>{faq.a}</p>
                    </details>
                  ))}
                </div>
              </section>

              {/* 11. Conclusion */}
              <section id="conclusion" data-section className={styles.contentSection}>
                <div className={styles.sectionHeading}>
                  <span>11 — CONCLUSION</span>
                  <h2>Make Electrical Safety Part of Your Business Maintenance Plan</h2>
                </div>
                <p>
                  Electrical infrastructure plays a critical role in business operations. Ignoring
                  electrical maintenance can result in equipment failures, unexpected interruptions
                  and potential safety hazards.
                </p>
                <p>
                  Regular electrical audits combined with a structured Annual Maintenance Contract
                  help businesses identify problems, plan preventive maintenance and maintain
                  reliable electrical systems.
                </p>
                <p>
                  Whether you operate a commercial office, restaurant, hotel, healthcare facility or
                  industrial unit, planned electrical maintenance is an important investment in your
                  business infrastructure.
                </p>
                <p>
                  Partner with <Link href="/" className={styles.inlineLink}>Liaison Bank</Link> for
                  structured AMC solutions and manage your recurring business maintenance
                  requirements with confidence.
                </p>
              </section>

              <div className={styles.articleEnd}>
                <div />
                END OF ARTICLE
                <div />
              </div>
            </article>
          </div>

          {/* CTA */}
          <section className={styles.cta}>
            <div className={styles.ctaPattern} />
            <div className={styles.ctaGlow} />
            <div className={styles.ctaCopy}>
              <div className={styles.kickerLight}>
                <span />
                GET STARTED
              </div>
              <h2>
                Ready to secure your <em>electrical infrastructure?</em>
              </h2>
              <p>
                Talk to Liaison Bank about an electrical audit AMC tailored to your property. Planned
                inspections, preventive maintenance and dedicated support.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <Link href="/services/electrical-audit" className={styles.primaryButton}>
                Electrical Audit AMC <span>→</span>
              </Link>
              <Link href="/contact" className={styles.secondaryButton}>
                Contact Liaison Bank <span>→</span>
              </Link>
            </div>
          </section>

          {/* Footer */}
          <footer className={styles.articleFooter}>
            <span>© {new Date().getFullYear()} Liaison Bank. All rights reserved.</span>
            <Link href="/articles" className={styles.backLink}>
              ← Back to Articles
            </Link>
          </footer>
        </div>
      </div>
    </>
  );
}