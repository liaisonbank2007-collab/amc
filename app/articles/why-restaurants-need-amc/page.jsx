// app/articles/why-restaurants-need-amc/page.jsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "../pest-control-commercial-kitchens/page.module.scss";

/* ─── Data ─── */
const TOC_ITEMS = [
    { id: "introduction", label: "Introduction" },
    { id: "what-is-amc", label: "What Is an AMC for Restaurants?" },
    { id: "seven-reasons", label: "Seven Reasons Restaurants Need AMC" },
    { id: "essential-services", label: "Essential AMC Services" },
    { id: "restaurant-types", label: "Types of Restaurants That Benefit" },
    { id: "process", label: "How the AMC Process Works" },
    { id: "benefits", label: "Benefits of Choosing Liaison Bank" },
    { id: "structured-vs-separate", label: "Structured AMC vs Managing Separately" },
    { id: "faq", label: "FAQ" },
    { id: "conclusion", label: "Conclusion" },
];

const AMC_COVERAGE = [
    "Fire extinguisher inspection and refilling.",
    "Fire safety audit and maintenance coordination.",
    "Electrical audit and preventive maintenance.",
    "Commercial kitchen pest control.",
    "Overhead and underground water tank cleaning.",
    "PNG infrastructure inspection and maintenance coordination.",
    "Applicable license renewal assistance.",
    "Scheduled maintenance and service reporting.",
];

const SEVEN_REASONS = [
    {
        num: "01",
        title: "Regular Fire Safety Maintenance",
        desc: "Commercial kitchens use cooking equipment, electrical appliances, gas systems and other heat-producing installations. Regular fire safety maintenance helps monitor fire extinguishers, inspect fire protection equipment and identify maintenance requirements.",
        items: [
            "Fire extinguisher inspection.",
            "Fire extinguisher refilling when required.",
            "Fire safety equipment maintenance.",
            "Scheduled servicing.",
            "Maintenance documentation.",
        ],
        link: { text: "Fire Safety AMC Services", href: "/services/fire-audit-amc" },
    },
    {
        num: "02",
        title: "Electrical Safety and Preventive Maintenance",
        desc: "Restaurants depend on electrical infrastructure for refrigerators, freezers, exhaust systems, lighting, air conditioning, cooking appliances and other equipment. Continuous usage can result in loose connections, overheating, damaged wiring and other electrical issues.",
        items: [
            "Electrical panel inspection.",
            "Wiring and connection checks.",
            "Electrical load assessment.",
            "Earthing inspection.",
            "Thermal imaging where appropriate.",
            "Preventive maintenance recommendations.",
        ],
        link: { text: "Electrical Audit AMC Services", href: "/services/electrical-audit-amc" },
    },
    {
        num: "03",
        title: "Regular Commercial Kitchen Pest Control",
        desc: "Food storage, cooking activities and waste generation can attract cockroaches, rodents, flies and other pests. A pest infestation can affect food hygiene, customer confidence and restaurant operations.",
        items: [
            "Cockroach control.",
            "Rodent monitoring and control.",
            "Ant control.",
            "Fly management.",
            "Inspection of pest entry points.",
            "Scheduled preventive treatments.",
        ],
        link: { text: "Pest Control AMC Services", href: "/services/pest-control-amc" },
    },
    {
        num: "04",
        title: "Commercial Water Tank Cleaning",
        desc: "Restaurants require water for food preparation, cooking, dishwashing, cleaning and sanitation. Over time, water storage tanks may accumulate sediment, dirt and other unwanted materials.",
        items: [
            "Overhead tank cleaning.",
            "Underground tank cleaning.",
            "Sediment and sludge removal.",
            "Suitable disinfection procedures.",
            "Tank condition inspection.",
            "Service documentation.",
        ],
        link: { text: "Water Tank Cleaning AMC Services", href: "/services/water-tank-amc" },
    },
    {
        num: "05",
        title: "License Renewal and Documentation Management",
        desc: "Restaurants must manage different registrations, permissions and licenses depending on their business activities, location and applicable regulations. Missing renewal deadlines can create operational and administrative difficulties.",
        items: [
            "Food-related licenses and registrations.",
            "Municipal permissions.",
            "Fire-related approvals.",
            "Shop and establishment registrations.",
            "Other applicable business permissions.",
        ],
        link: { text: "License Renewal AMC Services", href: "/services/license-renewal-amc" },
    },
    {
        num: "06",
        title: "PNG Infrastructure Maintenance",
        desc: "Restaurants using piped natural gas (PNG) depend on gas infrastructure for cooking operations. Gas pipeline systems and associated installations require appropriate inspection and maintenance by qualified professionals.",
        items: [
            "Pipeline condition checks.",
            "Leak detection arrangements.",
            "Connection inspection.",
            "Identification of visible damage.",
            "Maintenance recommendations.",
        ],
        link: { text: "PNG Infrastructure Services", href: "/services/png-services" },
    },
    {
        num: "07",
        title: "Better Maintenance Planning and Business Continuity",
        desc: "Restaurant owners already manage staff, customers, food procurement, suppliers and daily operations. Managing multiple maintenance vendors and recurring service dates adds another responsibility. An AMC helps organize maintenance schedules, track service activities and coordinate recurring requirements through a planned arrangement.",
        items: [],
        link: null,
    },
];

const ESSENTIAL_SERVICES = [
    {
        title: "Fire Extinguisher Maintenance",
        desc: "Inspection, servicing and refilling when required to maintain fire protection equipment.",
        link: { text: "Fire Safety AMC", href: "/services/fire-audit-amc" },
    },
    {
        title: "Electrical Audit",
        desc: "Inspection of electrical panels, wiring, connections and electrical infrastructure.",
        link: { text: "Electrical Audit AMC", href: "/services/electrical-audit-amc" },
    },
    {
        title: "Kitchen Pest Control",
        desc: "Preventive pest management for food preparation, storage and waste areas.",
        link: { text: "Pest Control AMC", href: "/services/pest-control-amc" },
    },
    {
        title: "Water Tank Cleaning",
        desc: "Scheduled cleaning and maintenance of overhead and underground water tanks.",
        link: { text: "Water Tank Cleaning AMC", href: "/services/water-tank-amc" },
    },
    {
        title: "License Renewal Support",
        desc: "Tracking applicable validity periods and coordinating renewal requirements.",
        link: { text: "License Renewal AMC", href: "/services/license-renewal-amc" },
    },
    {
        title: "PNG Infrastructure Maintenance",
        desc: "Maintenance coordination and inspection support for applicable gas infrastructure.",
        link: { text: "PNG Services", href: "/services/png-services" },
    },
];

const RESTAURANT_TYPES = [
    {
        num: "01",
        title: "Fine Dining Restaurants",
        desc: "Fine dining establishments operate commercial kitchens, dining areas, refrigeration systems and other facilities that require planned maintenance.",
    },
    {
        num: "02",
        title: "Quick Service Restaurants (QSR)",
        desc: "Fast-food outlets and quick-service restaurants operate continuously and depend on reliable kitchen equipment and infrastructure.",
    },
    {
        num: "03",
        title: "Cafes and Coffee Shops",
        desc: "Cafes use coffee machines, refrigeration equipment, electrical appliances and food storage facilities. Regular maintenance helps manage recurring operational requirements.",
    },
    {
        num: "04",
        title: "Bakeries and Sweet Shops",
        desc: "Bakeries and sweet shops use ovens, refrigerators, electrical equipment and food storage areas. Pest management and fire safety are also important considerations.",
    },
    {
        num: "05",
        title: "Cloud Kitchens",
        desc: "Cloud kitchens operate food preparation facilities without traditional dine-in arrangements. Their kitchen infrastructure, pest control, electrical safety and water storage systems require regular attention.",
    },
    {
        num: "06",
        title: "Food Courts and Restaurant Chains",
        desc: "Food courts and restaurant chains may operate multiple kitchens and outlets. A structured AMC approach can help coordinate maintenance requirements across different locations.",
    },
];

const PROCESS_STEPS = [
    {
        num: "01",
        title: "Site Assessment",
        desc: "Understand the restaurant layout, kitchen infrastructure, equipment and maintenance requirements.",
    },
    {
        num: "02",
        title: "AMC Planning",
        desc: "Identify the required service categories and prepare a suitable maintenance schedule.",
    },
    {
        num: "03",
        title: "Scheduled Maintenance",
        desc: "Coordinate planned inspections, cleaning, servicing and other agreed maintenance activities.",
    },
    {
        num: "04",
        title: "Reports and Support",
        desc: "Maintain service records, communicate observations and coordinate recurring maintenance requirements.",
    },
];

const BENEFITS = [
    { title: "Multiple Maintenance Services", desc: "Manage different maintenance categories through one service partner." },
    { title: "Preventive Maintenance", desc: "Identify maintenance requirements before they become major operational issues." },
    { title: "Scheduled Servicing", desc: "Organize recurring inspection and maintenance activities." },
    { title: "Improved Reliability", desc: "Support the maintenance of restaurant infrastructure." },
    { title: "Documentation Support", desc: "Maintain service and maintenance records." },
    { title: "Dedicated Coordination", desc: "Simplify recurring maintenance communication." },
    { title: "Long-Term Support", desc: "Build a structured approach to property maintenance." },
];

const COMPARISON_ROWS = [
    { without: "Separate service coordination", with: "Planned service coordination" },
    { without: "Maintenance may be reactive", with: "Preventive maintenance planning" },
    { without: "Multiple service schedules", with: "Organized maintenance calendar" },
    { without: "Records may be scattered", with: "Centralized service documentation" },
    { without: "Renewal dates may be overlooked", with: "Renewal tracking support where included" },
    { without: "Recurring tasks managed independently", with: "Agreed maintenance responsibilities" },
];

const FAQS = [
    {
        q: "Why do restaurants need an Annual Maintenance Contract?",
        a: "Restaurants need AMC services to manage recurring requirements such as fire extinguisher maintenance, electrical audits, pest control, water tank cleaning and applicable license renewals.",
    },
    {
        q: "What services are included in a restaurant AMC?",
        a: "A restaurant AMC can include fire safety maintenance, electrical audits, pest control, water tank cleaning, license renewal assistance and PNG infrastructure maintenance coordination, depending on the selected package.",
    },
    {
        q: "Is AMC necessary for small restaurants and cafes?",
        a: "Small restaurants and cafes also have recurring maintenance requirements. A suitable AMC can help them organize essential maintenance activities according to their size and operational needs.",
    },
    {
        q: "Can cloud kitchens take AMC services?",
        a: "Yes. Cloud kitchens can benefit from pest control, electrical maintenance, fire safety servicing and water tank cleaning based on their facility requirements.",
    },
    {
        q: "Does restaurant AMC include license renewal?",
        a: "License renewal assistance can be included as an agreed AMC service. The applicable licenses and renewal requirements depend on the restaurant's activities and location.",
    },
    {
        q: "How often should restaurants schedule maintenance?",
        a: "Maintenance frequency depends on equipment type, usage, site conditions, applicable standards and regulatory requirements. Different services may require different inspection and maintenance schedules.",
    },
    {
        q: "Does Liaison Bank provide AMC services for restaurant chains?",
        a: "Liaison Bank offers AMC solutions for commercial establishments. Restaurant chains can discuss their outlet locations, service categories and maintenance requirements to determine a suitable service arrangement.",
    },
];

/* ─── Component ─── */
export default function WhyRestaurantsNeedAMCArticle() {
    const [activeToc, setActiveToc] = useState("introduction");
    const [readingProgress, setReadingProgress] = useState(0);
    const contentRef = useRef(null);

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
            {/* ── Structured Data: Article ── */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Article",
                        headline:
                            "Why Restaurants Need an Annual Maintenance Contract (AMC): Importance of Regular Maintenance",
                        description:
                            "Discover why restaurants need an Annual Maintenance Contract (AMC) for fire safety, electrical audits, pest control, water tank cleaning and license renewals.",
                        author: { "@type": "Organization", name: "Liaison Bank" },
                        publisher: { "@type": "Organization", name: "Liaison Bank" },
                        image: "images/amcImg.png",
                        mainEntityOfPage: "/articles/why-restaurants-need-amc",
                    }),
                }}
            />
            {/* ── Structured Data: Breadcrumb ── */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "BreadcrumbList",
                        itemListElement: [
                            { "@type": "ListItem", position: 1, name: "Home", item: "/" },
                            { "@type": "ListItem", position: 2, name: "Articles", item: "/articles" },
                            {
                                "@type": "ListItem",
                                position: 3,
                                name: "Why Restaurants Need AMC",
                                item: "/articles/why-restaurants-need-amc",
                            },
                        ],
                    }),
                }}
            />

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
                        <span>Why Restaurants Need AMC</span>
                    </nav>

                    {/* Hero */}
                    <header className={styles.hero}>
                        <div className={styles.heroCopy}>
                            <div className={styles.kicker}>
                                <span />
                                RESTAURANT · AMC GUIDE
                            </div>
                            <h1>
                                Why Restaurants Need an <em>Annual Maintenance Contract</em>
                            </h1>
                            <p className={styles.heroSubtitle}>
                                Importance of Regular Maintenance for Restaurants &amp; Food Businesses
                            </p>
                            <p className={styles.heroIntro}>
                                Running a restaurant involves far more than food and service. Discover how a
                                structured AMC helps manage fire safety, electrical audits, pest control, water
                                tank cleaning and license renewals — so you can focus on your business.
                            </p>
                            <div className={styles.heroMeta}>
                                <div className={styles.brandMark}>LB</div>
                                <div>
                                    <strong>Liaison Bank</strong>
                                    <small>Restaurant AMC Desk</small>
                                </div>
                                <i />
                                <span className={styles.readTime}>10 MIN READ</span>
                                <span className={styles.metaTag}>RESTAURANT AMC</span>
                            </div>
                        </div>

                        <div className={styles.heroVisual}>
                            <div className={styles.heroFrameAccent} />
                            <div className={styles.imageFrame}>
                                <Image
                                    src="/images/amcImg.png"
                                    alt="Commercial restaurant kitchen maintenance and AMC services"
                                    fill
                                    priority
                                    className={styles.heroImage}
                                    sizes="(max-width: 680px) 100vw, 50vw"
                                />
                                <div className={styles.imageOverlay} />
                                <div className={styles.imageLabel}>
                                    <span />
                                    RESTAURANT INFRASTRUCTURE
                                </div>
                            </div>
                            <div className={styles.heroChip}>
                                <span>AMC CATEGORY</span>
                                <strong>Restaurant &amp; F&amp;B</strong>
                            </div>
                            <div className={styles.heroNote}>
                                <span>AMC</span>
                                <div>
                                    <strong>One Service Partner</strong>
                                    <small>Fire · Electrical · Pest · Water · Licensing</small>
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
                                                    document
                                                        .getElementById(item.id)
                                                        ?.scrollIntoView({ behavior: "smooth" });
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
                                <span className={styles.miniLabel}>NEED RESTAURANT AMC SUPPORT?</span>
                                <strong>Explore AMC for Restaurants</strong>
                                <Link href="/services/amc" className={styles.inlineLink}>
                                    AMC Services for Restaurants <span>→</span>
                                </Link>
                            </div>

                            <div className={styles.quickFacts}>
                                <div className={styles.quickFactsTitle}>QUICK FACTS</div>
                                <ul>
                                    <li>
                                        <strong>7+</strong>
                                        <span>Maintenance Categories</span>
                                    </li>
                                    <li>
                                        <strong>6</strong>
                                        <span>Restaurant Types Covered</span>
                                    </li>
                                    <li>
                                        <strong>4-Step</strong>
                                        <span>AMC Process</span>
                                    </li>
                                </ul>
                            </div>
                        </aside>

                        {/* Article body */}
                        <article className={styles.article} ref={contentRef}>
                            {/* Lead */}
                            <div className={styles.articleLead}>
                                <span className={styles.dropCap}>R</span>
                                <p>
                                    Running a restaurant involves much more than preparing food and serving
                                    customers. Restaurant owners and managers must manage kitchen equipment,
                                    electrical installations, fire safety equipment, water storage systems,
                                    hygiene, pest control and various licensing requirements. A structured{" "}
                                    <Link href="/services/amc" className={styles.inlineLink}>
                                        Annual Maintenance Contract (AMC)
                                    </Link>{" "}
                                    helps restaurants organize these recurring responsibilities through planned
                                    inspections, scheduled servicing and dedicated coordination.
                                </p>
                            </div>

                            {/* 1. Introduction */}
                            <section id="introduction" data-section className={styles.contentSection}>
                                <div className={styles.sectionHeading}>
                                    <span>01 — INTRODUCTION</span>
                                    <h2>Why Regular Maintenance Is Important for Restaurants</h2>
                                </div>
                                <p>
                                    Every day, commercial kitchens operate cooking equipment, refrigerators,
                                    exhaust systems, electrical appliances, gas infrastructure and water
                                    facilities. These systems require regular inspection and maintenance to
                                    support smooth business operations.
                                </p>
                                <p>
                                    Even a small maintenance issue can create operational challenges. Electrical
                                    faults may interrupt kitchen operations, pest infestations can affect
                                    hygiene, and poorly maintained fire extinguishers can create problems during
                                    emergencies.
                                </p>
                                <p>
                                    Managing these responsibilities individually can become time-consuming for
                                    restaurant owners. This is where an{" "}
                                    <Link href="/services/amc" className={styles.inlineLink}>
                                        AMC
                                    </Link>{" "}
                                    becomes valuable — providing a structured approach to managing recurring
                                    maintenance requirements through planned inspections, scheduled servicing,
                                    maintenance coordination and ongoing support.
                                </p>
                                <p>
                                    <Link href="/" className={styles.inlineLink}>
                                        Liaison Bank
                                    </Link>{" "}
                                    helps restaurants and food businesses manage recurring maintenance
                                    requirements through{" "}
                                    <Link href="/industries/food-beverage" className={styles.inlineLink}>
                                        Food &amp; Beverage Industry Solutions
                                    </Link>{" "}
                                    covering multiple service categories.
                                </p>

                                <div className={styles.statRow}>
                                    <div className={styles.statCard}>
                                        <span>MULTI-SERVICE</span>
                                        <strong>One Partner</strong>
                                        <small>Fire, electrical, pest, water, licensing and PNG.</small>
                                    </div>
                                    <div className={styles.statCard}>
                                        <span>PREVENTIVE</span>
                                        <strong>Planned Inspections</strong>
                                        <small>Identify issues before they disrupt operations.</small>
                                    </div>
                                    <div className={styles.statCard}>
                                        <span>COMPLIANCE</span>
                                        <strong>Documentation Support</strong>
                                        <small>Service records and renewal tracking assistance.</small>
                                    </div>
                                </div>
                            </section>

                            {/* 2. What Is AMC */}
                            <section id="what-is-amc" data-section className={styles.contentSection}>
                                <div className={styles.sectionHeading}>
                                    <span>02 — DEFINITION</span>
                                    <h2>What Is an AMC for Restaurants?</h2>
                                </div>
                                <p>
                                    An Annual Maintenance Contract for restaurants is a planned service
                                    arrangement designed to manage recurring maintenance requirements within
                                    restaurant premises. Depending on the selected service package, a restaurant
                                    AMC may cover:
                                </p>
                                <ul className={styles.checkList}>
                                    {AMC_COVERAGE.map((item, i) => (
                                        <li key={i}>
                                            <span>✓</span> {item}
                                        </li>
                                    ))}
                                </ul>
                                <div className={styles.notice}>
                                    <span>i</span>
                                    <p>
                                        Instead of managing every maintenance activity separately, restaurants
                                        can organize their recurring requirements through a structured AMC
                                        arrangement. The actual services, schedules and responsibilities depend
                                        on the agreed AMC scope.
                                    </p>
                                </div>
                            </section>

                            {/* 3. Seven Reasons */}
                            <section id="seven-reasons" data-section className={styles.contentSection}>
                                <div className={styles.sectionHeading}>
                                    <span>03 — WHY AMC</span>
                                    <h2>Seven Important Reasons Why Restaurants Need AMC</h2>
                                </div>
                                <p>
                                    Restaurants face a unique combination of fire, electrical, hygiene and
                                    compliance risks. Here are the key reasons a structured AMC is essential.
                                </p>

                                <div className={styles.benefitList}>
                                    {SEVEN_REASONS.map((item) => (
                                        <div className={styles.benefit} key={item.num}>
                                            <span>{item.num}</span>
                                            <div>
                                                <h3>{item.title}</h3>
                                                <p>{item.desc}</p>
                                                {item.items.length > 0 && (
                                                    <ul className={styles.checkList} style={{ marginTop: 10 }}>
                                                        {item.items.map((sub, j) => (
                                                            <li key={j}>
                                                                <span>✓</span> {sub}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                )}
                                                {item.link && (
                                                    <Link
                                                        href={item.link.href}
                                                        className={styles.inlineLink}
                                                        style={{ display: "inline-block", marginTop: 10 }}
                                                    >
                                                        {item.link.text} <span>→</span>
                                                    </Link>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* 4. Essential Services */}
                            <section id="essential-services" data-section className={styles.contentSection}>
                                <div className={styles.sectionHeading}>
                                    <span>04 — SERVICES</span>
                                    <h2>Essential AMC Services Every Restaurant Should Consider</h2>
                                </div>
                                <p>
                                    Different restaurants have different infrastructure and maintenance
                                    requirements. The following services can be considered based on the
                                    property's needs.
                                </p>
                                <div className={styles.pestGrid}>
                                    {ESSENTIAL_SERVICES.map((item, i) => (
                                        <div className={styles.pestCard} key={i}>
                                            <span className={styles.pestNum}>
                                                {String(i + 1).padStart(2, "0")}
                                            </span>
                                            <h3>{item.title}</h3>
                                            <p>{item.desc}</p>
                                            <Link
                                                href={item.link.href}
                                                className={styles.inlineLink}
                                                style={{ display: "inline-block", marginTop: 10 }}
                                            >
                                                {item.link.text} <span>→</span>
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* 5. Restaurant Types */}
                            <section id="restaurant-types" data-section className={styles.contentSection}>
                                <div className={styles.sectionHeading}>
                                    <span>05 — WHO BENEFITS</span>
                                    <h2>Types of Restaurants That Can Benefit from AMC</h2>
                                </div>
                                <p>
                                    AMC services are useful for different food businesses, regardless of their
                                    size or operating model.
                                </p>
                                <div className={styles.industryList}>
                                    {RESTAURANT_TYPES.map((item) => (
                                        <div key={item.num}>
                                            <span>{item.num}</span>
                                            <div>
                                                <h3>{item.title}</h3>
                                                <p>{item.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className={styles.relatedServices} style={{ marginTop: 24 }}>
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
                                        RELATED INDUSTRY SOLUTIONS
                                    </small>
                                    {[
                                        { label: "Food & Beverage Industry Solutions", href: "/industries/food-beverage" },
                                        { label: "Hospitality Industry Solutions", href: "/industries/hospitality" },
                                    ].map((s, i) => (
                                        <Link
                                            key={i}
                                            href={s.href}
                                            className={styles.inlineLink}
                                            style={{ display: "block", marginBottom: 6 }}
                                        >
                                            {s.label}
                                        </Link>
                                    ))}
                                </div>
                            </section>

                            {/* 6. Process */}
                            <section id="process" data-section className={styles.contentSection}>
                                <div className={styles.sectionHeading}>
                                    <span>06 — PROCESS</span>
                                    <h2>How Liaison Bank's Restaurant AMC Process Works</h2>
                                </div>
                                <p>
                                    Liaison Bank follows a structured approach to help restaurants manage
                                    recurring maintenance requirements.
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
                                    <h2>Benefits of Choosing Liaison Bank for Restaurant AMC</h2>
                                </div>
                                <p>
                                    Restaurants need a reliable approach to managing recurring maintenance
                                    activities. Liaison Bank aims to simplify these requirements through
                                    structured AMC solutions.
                                </p>
                                <div className={styles.pestGrid}>
                                    {BENEFITS.map((b, i) => (
                                        <div className={styles.pestCard} key={i}>
                                            <span className={styles.pestNum}>
                                                {String(i + 1).padStart(2, "0")}
                                            </span>
                                            <h3>{b.title}</h3>
                                            <p>{b.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* 8. Structured vs Separate */}
                            <section id="structured-vs-separate" data-section className={styles.contentSection}>
                                <div className={styles.sectionHeading}>
                                    <span>08 — COMPARISON</span>
                                    <h2>Why Choose a Structured AMC Instead of Managing Maintenance Separately</h2>
                                </div>
                                <p>
                                    When restaurant owners manage every maintenance activity independently, they
                                    may need to coordinate different service providers, track multiple schedules
                                    and maintain separate service records. A structured AMC can simplify this
                                    process.
                                </p>

                                <div style={{ overflowX: "auto", marginTop: 20 }}>
                                    <table
                                        style={{
                                            width: "100%",
                                            borderCollapse: "collapse",
                                            fontSize: 14,
                                            lineHeight: 1.6,
                                        }}
                                    >
                                        <thead>
                                            <tr>
                                                <th
                                                    style={{
                                                        textAlign: "left",
                                                        padding: "12px 16px",
                                                        borderBottom: "2px solid var(--accent-1, #d4a853)",
                                                        fontWeight: 700,
                                                    }}
                                                >
                                                    Without a Structured AMC
                                                </th>
                                                <th
                                                    style={{
                                                        textAlign: "left",
                                                        padding: "12px 16px",
                                                        borderBottom: "2px solid var(--accent-1, #d4a853)",
                                                        fontWeight: 700,
                                                    }}
                                                >
                                                    With a Structured AMC
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {COMPARISON_ROWS.map((row, i) => (
                                                <tr key={i}>
                                                    <td
                                                        style={{
                                                            padding: "12px 16px",
                                                            borderBottom: "1px solid rgba(0,0,0,0.08)",
                                                            color: "#666",
                                                        }}
                                                    >
                                                        {row.without}
                                                    </td>
                                                    <td
                                                        style={{
                                                            padding: "12px 16px",
                                                            borderBottom: "1px solid rgba(0,0,0,0.08)",
                                                            fontWeight: 500,
                                                        }}
                                                    >
                                                        {row.with}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                <div className={styles.notice} style={{ marginTop: 18 }}>
                                    <span>i</span>
                                    <p>
                                        The actual benefits depend on the AMC agreement and services selected.
                                    </p>
                                </div>
                            </section>

                            {/* 9. FAQ */}
                            <section id="faq" data-section className={styles.contentSection}>
                                <div className={styles.sectionHeading}>
                                    <span>09 — FAQ</span>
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

                            {/* 10. Conclusion */}
                            <section id="conclusion" data-section className={styles.contentSection}>
                                <div className={styles.sectionHeading}>
                                    <span>10 — CONCLUSION</span>
                                    <h2>Focus on Your Restaurant While Managing Maintenance Through AMC</h2>
                                </div>
                                <p>
                                    Running a successful restaurant requires continuous attention to food
                                    quality, customer service, employees and daily operations. At the same time,
                                    fire safety, electrical infrastructure, pest management, water storage
                                    hygiene and licensing requirements must not be overlooked.
                                </p>
                                <p>
                                    A structured Annual Maintenance Contract helps restaurant owners organize
                                    these recurring responsibilities through planned services and maintenance
                                    coordination.
                                </p>
                                <p>
                                    Whether you operate a fine dining restaurant, cafe, cloud kitchen, bakery,
                                    QSR or multi-outlet restaurant chain, AMC can become an important part of
                                    your business maintenance strategy.
                                </p>
                                <p>
                                    Partner with{" "}
                                    <Link href="/" className={styles.inlineLink}>
                                        Liaison Bank
                                    </Link>{" "}
                                    for comprehensive{" "}
                                    <Link href="/services/amc" className={styles.inlineLink}>
                                        AMC solutions for restaurants
                                    </Link>{" "}
                                    and focus on growing your restaurant business while managing recurring
                                    maintenance requirements through a structured approach.
                                </p>

                                <div className={styles.relatedServices} style={{ marginTop: 28 }}>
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
                                        EXPLORE RELATED AMC SERVICES
                                    </small>
                                    {[
                                        { label: "Fire Safety AMC Services", href: "/services/fire-audit-amc" },
                                        { label: "Electrical Audit AMC Services", href: "/services/electrical-audit-amc" },
                                        { label: "Pest Control AMC Services", href: "/services/pest-control-amc" },
                                        { label: "Water Tank Cleaning AMC Services", href: "/services/water-tank-amc" },
                                        { label: "License Renewal AMC Services", href: "/services/license-renewal-amc" },
                                        { label: "PNG Infrastructure Services", href: "/services/png-services" },
                                    ].map((s, i) => (
                                        <Link
                                            key={i}
                                            href={s.href}
                                            className={styles.inlineLink}
                                            style={{ display: "block", marginBottom: 6 }}
                                        >
                                            {s.label} <span>→</span>
                                        </Link>
                                    ))}
                                </div>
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
                                Manage Your Restaurant with a Structured <em>AMC Plan</em>
                            </h2>
                            <p>
                                Partner with Liaison Bank for fire safety, electrical audits, pest control,
                                water tank cleaning, license renewal and PNG infrastructure maintenance — all
                                through one coordinated AMC.
                            </p>
                        </div>
                        <div className={styles.ctaActions}>
                            <Link href="/services/amc" className={styles.primaryButton}>
                                Explore AMC Services for Restaurants <span>→</span>
                            </Link>
                            <Link href="/contact" className={styles.secondaryButton}>
                                Get a Restaurant AMC Consultation <span>→</span>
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