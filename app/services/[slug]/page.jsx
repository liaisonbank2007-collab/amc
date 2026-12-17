import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAMCServiceBySlug as getService,
  getAMCServices as getServices,
  getServiceImage as imageUrl,
  SITE_URL as SITE,
  SERVICES_PATH as PATH,
} from "../amc-api";
import styles from "./AMCServiceDetail.module.scss";
const arr = v => Array.isArray(v) ? v : [];
const safeHref = v => typeof v === "string" && v.startsWith("/") && !v.startsWith("//") && !/[\\\s]/.test(v) ? v : null;
const visible = page => arr(page.sections).filter(s => s.isVisible !== false).sort((a,b) => a.sortOrder-b.sortOrder);
const itemText = x => typeof x === "string" ? x : [x?.title, x?.description].filter(Boolean).join(" — ");
const faqItems = c => arr(c.items).filter(x => x?.question && x?.answer).map(x => ({q:x.question,a:x.answer}));
// ==========================================
// SERVICE SEO CONFIGURATION
// ==========================================
const COMPANY = "AMC Services Private Limited";
const DEFAULT_IMAGE = `${SITE}/images/amc-og-image.png`;
const ORGANIZATION_ID = `${SITE}/#organization`;
const WEBSITE_ID = `${SITE}/#website`;
const areaServed = ["Mumbai", "Navi Mumbai"].map(name => ({
  "@type": "City", name,
}));

function companyTitle(value, fallback) {
  const title = String(value || fallback).trim()
    .replace(/\s*[|–—-]\s*(?:Liaison Bank(?: AMC)?|AMC Services Private Limited|AMC Services Pvt Ltd)\s*$/i, "");
  return `${title} | ${COMPANY}`;
}

// ==========================================
// DYNAMIC SERVICE SEO
// ==========================================

function getSEO(service, slug) {
  const p = service.page;

  const name =
    service.amcType ||
    service.shortTitle ||
    "AMC Service";

  const url =
    `${SITE}${PATH}/${encodeURIComponent(
      service.slug || slug
    )}`;

  const title = companyTitle(
    p.seoTitle,
    `${name} in Mumbai`
  );

  const description =
    p.seoDescription ||
    service.description ||
    `Explore ${name} services from ${COMPANY} in Mumbai and Navi Mumbai.`;

  // ========================================
  // GET PARTICULAR SERVICE HERO SECTION
  // ========================================

  const heroSection = visible(p).find(
    (section) => section.sectionType === "HERO"
  );

  // ========================================
  // DYNAMIC SERVICE IMAGE PRIORITY
  // ========================================

  const image =
    imageUrl(service.serviceImage) ||
    imageUrl(heroSection?.content?.image) ||
    imageUrl(p.ogImage) ||
    DEFAULT_IMAGE;

  const absoluteImage = new URL(
    image,
    SITE
  ).href;

  return {
    name,

    url,

    title,

    description,

    image: absoluteImage,

    ogTitle: companyTitle(
      p.ogTitle,
      title
    ),

    ogDescription:
      p.ogDescription || description,
  };
}



export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service?.page) return {
    title: "Service Not Found", robots: { index: false, follow: false },
  };
  const p = service.page;
  const seo = getSEO(service, slug);
  const index = p.robotsIndex !== false;
  const follow = p.robotsFollow !== false;
  return {
    title: { absolute: seo.title },
    description: seo.description,
    alternates: { canonical: seo.url },
    robots: { index, follow, googleBot: {
      index, follow, "max-image-preview": "large",
      "max-snippet": -1, "max-video-preview": -1,
    } },
    openGraph: {
      type: "website", locale: "en_IN", siteName: COMPANY,
      url: seo.url, title: seo.ogTitle, description: seo.ogDescription,
      images: [{ url: seo.image, alt: `${seo.name} - ${COMPANY}`,
        ...(seo.image === DEFAULT_IMAGE ? { width: 1200, height: 630 } : {}) }],
    },
    twitter: { card: "summary_large_image", title: seo.ogTitle,
      description: seo.ogDescription, images: [seo.image] },
  };
}

function Schema({ data }) {
  return <script id="amc-service-detail-structured-data" type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

function getServiceSchema(data, slug, faqs) {
  const seo = getSEO(data, slug);
  const { url, name, title, description, image } = seo;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": `${url}#webpage`,
        url, name: title, description, inLanguage: "en-IN",
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORGANIZATION_ID },
        about: { "@id": `${url}#service` },
        mainEntity: { "@id": `${url}#service` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        primaryImageOfPage: { "@type": "ImageObject", url: image },
      },
      {
        "@type": "Service", "@id": `${url}#service`,
        name, serviceType: name, description, url, image,
        provider: { "@id": ORGANIZATION_ID }, areaServed,
      },
      {
        "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`,
        itemListElement: [["Home", `${SITE}/`], ["AMC Services", `${SITE}${PATH}`], [name, url]]
          .map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
      },
      ...(faqs.length ? [{
        "@type": "FAQPage", "@id": `${url}#faq`, url,
        isPartOf: { "@id": `${url}#webpage` },
        mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }] : []),
    ],
  };
}

function Section({section,data,all}) {
 const raw=section.content || {};
  const c={...raw, items:arr(raw.items).length ? raw.items : arr(raw.steps),
    buttons:raw.buttons || (raw.primaryButtonText ? [{label:raw.primaryButtonText,href:"/contact"}, ...(raw.secondaryButtonText ? [{label:raw.secondaryButtonText,href:"/services"}] : [])] : []),
    button:raw.button || {label:raw.buttonText,href:raw.buttonLink}};
 const service={title:data.amcType,shortTitle:data.shortTitle||data.amcType,heroTitle:c.heroTitle||c.title||data.amcType,heroHighlight:c.heroHighlight,heroDescription:c.heroDescription||c.description||data.description,icon:imageUrl(c.image||data.serviceImage),introTitle:c.title,intro:arr(c.paragraphs),challenges:arr(c.items),scope:arr(c.items),processDescription:c.description,faqs:faqItems(c)};
 const commonIndustries=arr(c.items), commonBenefits=arr(c.items);
 const relatedServices=(arr(c.serviceIds).length ? arr(c.serviceIds).map(id=>all.find(x=>x.id===id && x.id!==data.id)) : arr(c.items).map(item=>all.find(x=>item.href===`/services/${x.slug}` && x.id!==data.id))).filter(Boolean).map(x=>[x.slug,{title:x.amcType,category:x.tag||"AMC Service",icon:imageUrl(x.serviceImage),description:arr(c.items).find(item=>item.href===`/services/${x.slug}`)?.description || x.description}]);
 switch(section.sectionType) {
case "HERO":
return (
<section className={styles["amc-detail-hero"]}>

        <div className={styles["amc-detail-hero-content"]}>

          {c.eyebrow && <span className={styles["amc-detail-eyebrow"]}><i />{c.eyebrow}</span>}

          <h1>
            {service.heroTitle}
            {service.heroHighlight && <span>{service.heroHighlight}</span>}
          </h1>

          {c.subtitle && <h2 className={styles["amc-hero-subtitle"]}>{c.subtitle}</h2>}
          <p>{service.heroDescription}</p>
          {arr(c.highlights).length > 0 && <ul className={styles["amc-hero-highlights"]}>{c.highlights.map((x,i)=><li key={i}>{itemText(x)}</li>)}</ul>}

          <div className={styles["amc-detail-actions"]}>{arr(c.buttons).map((button, i) => safeHref(button.href) && <Link key={i} href={safeHref(button.href)} className={i === 0 ? styles["amc-detail-primary"] : styles["amc-detail-secondary"]}>{button.label} <span>↗</span></Link>)}</div>

          <div className={styles["amc-detail-trust"]}>
            <span>PLANNED MAINTENANCE</span>
            <i />
            <span>BUSINESS SUPPORT</span>
            <i />
            <span>AMC SOLUTIONS</span>
          </div>

        </div>

        <div className={styles["amc-detail-visual"]}>

          <div className={styles["amc-detail-orbit"] + " " + styles["orbit-a"]} />
          <div className={styles["amc-detail-orbit"] + " " + styles["orbit-b"]} />

          <div className={styles["amc-detail-icon-card"]}>
            <div className={styles["amc-detail-icon"]}>
              {service.icon && <img src={service.icon} alt={service.title} width={110} height={110} />}
            </div>

            <span>AMC SERVICE</span>
            <strong>{service.shortTitle}</strong>
            <small>BY AMC SERVICES PRIVATE LIMITED</small>
          </div>

          <div className={styles["amc-detail-floating"] + " " + styles["floating-a"]}>
            <span>✓</span>
            <div>
              <strong>Structured Support</strong>
              <small>Planned Service Coordination</small>
            </div>
          </div>

          <div className={styles["amc-detail-floating"] + " " + styles["floating-b"]}>
            <span>✳</span>
            <div>
              <strong>Business Focused</strong>
              <small>Maintenance Solutions</small>
            </div>
          </div>

        </div>

      </section>
);
case "INTRODUCTION":
if (!service.intro.length && !c.description) return null;
return (
<section className={styles["amc-detail-intro"]}>

        <div className={styles["amc-detail-section-label"]}>
          01 / ABOUT THIS SERVICE
        </div>

        <div className={styles["amc-detail-two-column"]}>

          <h2>
            {service.introTitle}
          </h2>

          <div className={styles["amc-detail-copy"]}>
            {c.description && <p>{c.description}</p>}
             {service.intro.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <Link href="/about-us">
              Discover AMC Services Private Limited <span>↗</span>
            </Link>
          </div>

        </div>

      </section>
);
case "CHALLENGES":
if (!service.challenges.length) return null;
return (
<section className={styles["amc-detail-challenges"]}>

        <div className={styles["amc-detail-heading"]}>
          <span>02 / BUSINESS CHALLENGES</span>

          <h2>{c.title}</h2>

          {c.description && <p>{c.description}</p>}
        </div>

        <div className={styles["amc-detail-challenge-grid"]}>

          {service.challenges.map((item, index) => (
            <div className={styles["amc-challenge-item"]} key={index}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div className={styles["amc-item-copy"]}><h3>{typeof item === "string" ? item : item.title}</h3>{item.description && <p>{item.description}</p>}</div>
              <i>↗</i>
            </div>
          ))}

        </div>

      </section>
);
case "SERVICE_SCOPE":
if (!service.scope.length) return null;
return (
<section className={styles["amc-detail-scope"]}>

        <div className={styles["amc-detail-scope-heading"]}>

          <span className={styles["amc-detail-section-label"]}>
            03 / SERVICE SCOPE
          </span>

          <h2>{c.title}</h2>

          {c.description && <p>{c.description}</p>}

        </div>

        <div className={styles["amc-detail-scope-list"]}>

          {service.scope.map((item, index) => (
            <div className={styles["amc-scope-item"]} key={index}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div className={styles["amc-item-copy"]}><h3>{typeof item === "string" ? item : item.title}</h3>{item.description && <p>{item.description}</p>}</div>
              <i>✓</i>
            </div>
          ))}

        </div>

      </section>
);
case "INDUSTRIES":
if (!commonIndustries.length) return null;
return (
<section className={styles["amc-detail-industries"]}>

        <div className={styles["amc-detail-heading"]}>
          <span>04 / INDUSTRIES WE SERVE</span>

          <h2>{c.title}</h2>

          {c.description && <p>{c.description}</p>}
        </div>

        <div className={styles["amc-detail-industry-grid"]}>

          {commonIndustries.map((industry, index) => (
            <div key={index} className={styles["amc-detail-industry"]}>
              <span>0{index + 1}</span>
              <h3>{typeof industry === "string" ? industry : industry.title}</h3>
              {industry.description && <p>{industry.description}</p>}
            </div>
          ))}

        </div>

      </section>
);
case "BENEFITS":
if (!commonBenefits.length) return null;
return (
<section className={styles["amc-detail-benefits"]}>

        <div className={styles["amc-detail-heading"]}>
          <span>05 / WHY AMC SERVICES PRIVATE LIMITED</span>

          <h2>{c.title}</h2>
        </div>

        <div className={styles["amc-detail-benefit-grid"]}>

          {commonBenefits.map((benefit, index) => (
            <article key={benefit.title}>
              <span>0{index + 1}</span>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}

        </div>

      </section>
);
case "PROCESS":
if (!arr(c.items).length) return null;
return (
<section className={styles["amc-detail-process"]}>

        <div className={styles["amc-detail-heading"]}>
          <span>06 / OUR PROCESS</span>

          <h2>{c.title}</h2>

          <p>{service.processDescription}</p>
        </div>

        <div className={styles["amc-detail-process-grid"]}>

          {arr(c.items).map((item, index) => (
            <article key={String(index + 1).padStart(2, "0")}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}

        </div>

      </section>
);
case "RELATED_SERVICES":
if (!relatedServices.length) return null;
return (
<section className={styles["amc-detail-related"]}>

        <div className={styles["amc-detail-heading"]}>
          <span>07 / EXPLORE MORE SERVICES</span>

          <h2>{c.title}</h2>
        </div>

        <div className={styles["amc-related-grid"]}>

          {relatedServices.map(([relatedSlug, related]) => (
            <Link
              href={`/services/${relatedSlug}`}
              className={styles["amc-related-card"]}
              key={relatedSlug}
            >
              <div className={styles["amc-related-icon"]}>
                {related.icon && <img src={related.icon} alt="" width={48} height={48} />}
              </div>

              <span>{related.category}</span>
              <h3>{related.title}</h3>
              {related.description && <p>{related.description}</p>}
              <i>Explore Service ↗</i>
            </Link>
          ))}

        </div>

        <Link href="/services" className={styles["amc-all-services"]}>
          View All AMC Services <span>↗</span>
        </Link>

      </section>
);
case "FAQ":
if (!service.faqs.length) return null;
return (
<section className={styles["amc-detail-faq"]}>

        <div className={styles["amc-detail-faq-heading"]}>

          <span>08 / FREQUENTLY ASKED QUESTIONS</span>

          <h2>{c.title}</h2>

          {c.description && <p>{c.description}</p>}

        </div>

        <div className={styles["amc-detail-faq-list"]}>

          {service.faqs.map((faq, index) => (
            <details key={faq.q} className={styles["amc-detail-faq-item"]}>

              <summary>
                <span>0{index + 1}</span>
                <strong>{faq.q}</strong>
                <i>+</i>
              </summary>

              <p>{faq.a}</p>

            </details>
          ))}

        </div>

      </section>
);
case "CTA":
if (!c.title) return null;
return (
<section className={styles["amc-detail-cta"]}>

        <div className={styles["amc-detail-cta-watermark"]}>AMC</div>

        <div className={styles["amc-detail-cta-content"]}>

          <span>YOUR BUSINESS. OUR SERVICE SUPPORT.</span>

          <h2>{c.title}</h2>

          <p>{c.description}</p>

          {safeHref(c.button?.href) && <Link href={safeHref(c.button.href)}>{c.button.label} <span>↗</span></Link>}

        </div>

      </section>
);
case "RICH_TEXT":
 return <section className={styles["amc-detail-intro"]}><div className={styles["amc-detail-two-column"]}><h2>{c.title}</h2><div className={styles["amc-detail-copy"]}>{c.description && <p>{c.description}</p>}{arr(c.paragraphs).map((x,i)=><p key={i}>{itemText(x)}</p>)}</div></div></section>;
case "SERVICE_AREAS":
 return <section className={styles["amc-detail-benefits"]}><div className={styles["amc-detail-heading"]}><h2>{c.title}</h2><p>{c.description}</p></div><div className={styles["amc-detail-benefit-grid"]}>{arr(c.items).map((x,i)=><article key={i}><h3>{typeof x === "string" ? x : x.title}</h3><p>{x.description}</p></article>)}</div></section>;
default: return null;
 }
}
// ==========================================
// DYNAMIC SERVICE PAGE
// ==========================================
export default async function Page({ params }) {
  const { slug } = await params;
  const data = await getService(slug);
  if (!data?.page) notFound();

  const sections = visible(data.page);
  const all = sections.some(s => s.sectionType === "RELATED_SERVICES")
    ? arr(await getServices()) : [];
  const faqs = sections.filter(s => s.sectionType === "FAQ")
    .flatMap(s => faqItems(s.content || {}));
  const structuredData = getServiceSchema(data, slug, faqs);

  return (
    <div className={styles["amc-detail-page"]}>
      <Schema data={structuredData} />
      <nav className={styles["amc-detail-breadcrumb"]} aria-label="Breadcrumb">
        <Link href="/">Home</Link><span>/</span>
        <Link href={PATH}>AMC Services</Link><span>/</span>
        <span aria-current="page">{data.amcType}</span>
      </nav>
      {sections.map(section => (
        <Section key={section.id || section.sectionKey}
          section={section} data={data} all={all} />
      ))}
    </div>
  );
}
