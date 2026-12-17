"use client";

import { useEffect } from "react";
import Link from "next/link";
import styles from "./AMCServicesPage.module.scss";

const industries = [
  { icon: "🍽️", title: "Restaurants & F&B", desc: "Restaurants, cafes, cloud kitchens, bakeries and food establishments." },
  { icon: "🏨", title: "Hotels & Hospitality", desc: "Hotels, resorts, banquet halls and hospitality facilities." },
  { icon: "🏥", title: "Healthcare", desc: "Hospitals, clinics, nursing homes and healthcare facilities." },
  { icon: "🏢", title: "Commercial Offices", desc: "Corporate offices, business centres and commercial properties." },
  { icon: "🏭", title: "Industrial Facilities", desc: "Factories, warehouses, manufacturing and industrial units." },
  { icon: "🛍️", title: "Retail & Commercial", desc: "Shopping outlets, supermarkets and retail establishments." },
];

const process = [
  { no: "01", title: "Site Assessment", desc: "Understand your premises, infrastructure and maintenance requirements." },
  { no: "02", title: "AMC Planning", desc: "Identify relevant services and develop a suitable maintenance plan." },
  { no: "03", title: "Scheduled Maintenance", desc: "Coordinate planned inspections and maintenance activities." },
  { no: "04", title: "Reports & Support", desc: "Maintain service records and provide ongoing assistance." },
];

const benefits = [
  ["01", "One Service Partner", "Coordinate multiple maintenance requirements through one professional service partner."],
  ["02", "Preventive Maintenance", "Plan periodic maintenance to identify potential issues before they become major concerns."],
  ["03", "Improved Reliability", "Support the consistent operation of essential business infrastructure."],
  ["04", "Safety Focused", "Prioritise fire safety, electrical inspections and infrastructure upkeep."],
  ["05", "Dedicated Support", "Get assistance with service coordination and recurring maintenance requirements."],
  ["06", "Long-Term Support", "Build a structured approach to maintaining your commercial premises."],
];

const faqs = [
  {
    q: "What are AMC services?",
    a: "Annual Maintenance Contract (AMC) services are planned maintenance arrangements designed to support the inspection, upkeep and servicing of business infrastructure and essential equipment over an agreed period.",
  },
  {
    q: "Which AMC services does AMC Services Private Limited provide?",
    a: "AMC Services Private Limited offers fire extinguisher refilling, fire safety audit support, electrical audit support, PNG infrastructure audits, pest control, water tank cleaning and license renewal assistance.",
  },
  {
    q: "Which industries can benefit from AMC services?",
    a: "Restaurants, hotels, hospitals, clinics, offices, factories, warehouses, retail outlets, commercial kitchens and other commercial establishments can benefit from structured AMC services.",
  },
  {
    q: "Can I choose individual AMC services?",
    a: "Yes. Businesses can enquire about individual maintenance services or discuss a combination of services based on their premises, operational requirements and service scope.",
  },
  {
    q: "How can I request an AMC quotation?",
    a: "Contact AMC Services Private Limited through the enquiry form or contact details on our website. Share your business type, location and required services to discuss a suitable quotation.",
  },
  {
    q: "Does AMC Services Private Limited provide AMC services for restaurants and hotels?",
    a: "Yes. Our service offerings include fire safety, pest control, electrical audit, PNG infrastructure audit, water tank cleaning and license renewal assistance for restaurants, hotels and hospitality establishments.",
  },
];

export default function AMCServicesPage({ services = [] }) {
  useEffect(() => {
    const elements = document.querySelectorAll(
      `.${styles["amc-services-page"]} .${styles["amc-reveal"]}`
    );

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) =>
        element.classList.add(styles["amc-visible"])
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles["amc-visible"]);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -45px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles["amc-services-page"]}>

      {/* HERO */}
      <section className={styles["amc-hero"]}>
        <div className={styles["amc-hero-grid"]} />

        <div className={styles["amc-hero-content"] + " " + styles["amc-reveal"] + " " + styles["amc-reveal--hero"]}>
          <h1>
            Annual Maintenance Contract Services
            <span> in Mumbai &amp; Navi Mumbai.</span>
          </h1>

          <p>
            AMC Services Private Limited is your professional partner for
            annual maintenance contracts in Mumbai and Navi Mumbai.
            Explore fire safety, electrical audits, PNG pipeline maintenance,
            pest control, water tank cleaning and license renewal services.
          </p>

          <div className={styles["amc-hero-actions"]}>
            <Link href="/quote-cart" className={styles["amc-btn-primary"]}>
              Get AMC Quote <span>↗</span>
            </Link>

            <a href="#our-amc-services" className={styles["amc-btn-outline"]}>
              Explore Our Services <span>↓</span>
            </a>
          </div>

          <div className={styles["amc-hero-bottom"]}>
            <span>SAFETY</span>
            <i />
            <span>MAINTENANCE</span>
            <i />
            <span>BUSINESS SUPPORT</span>
          </div>
        </div>

        <div className={styles["amc-hero-visual"] + " " + styles["amc-reveal"] + " " + styles["amc-reveal--zoom"]}>
          <div className={styles["amc-orbit"] + " " + styles["orbit-one"]} />
          <div className={styles["amc-orbit"] + " " + styles["orbit-two"]} />

          <div className={styles["amc-hero-center"]}>
            {/* <span className={styles["amc-center-icon"]}>LB</span> */}
            <strong>AMC</strong>
            <small>CARE FOR YOUR BUSINESS</small>
          </div>

          <div className={styles["amc-floating-card"] + " " + styles["float-top"]}>
            <span>✳</span>
            <div>
              <strong>{services.length} Core Services</strong>
              <small>One Service Partner</small>
            </div>
          </div>

          <div className={styles["amc-floating-card"] + " " + styles["float-bottom"]}>
            <span>✓</span>
            <div>
              <strong>Planned Maintenance</strong>
              <small>Structured Service Support</small>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className={styles["amc-intro"]}>
        <div className={styles["amc-section-label"] + " " + styles["amc-reveal"] + " " + styles["amc-reveal--fade"]}>
          01 / ABOUT OUR AMC
        </div>

        <div className={styles["amc-intro-layout"]}>
          <h2 className={styles["amc-reveal"] + " " + styles["amc-reveal--left"]}>
            Your Business Deserves
            <span> Consistent Care.</span>
          </h2>

          <div className={styles["amc-intro-copy"] + " " + styles["amc-reveal"] + " " + styles["amc-reveal--right"]}>
            <p>
              Managing multiple maintenance requirements should not
              distract you from running your business. AMC Services Private Limited
              brings essential Annual Maintenance Contract services
              together through a coordinated service approach.
            </p>

            <p>
              We support commercial establishments with fire safety,
              electrical inspections, PNG infrastructure audits,
              pest management, water tank cleaning and license renewal
              assistance. Our objective is to simplify maintenance
              coordination and help businesses maintain their facilities.
            </p>

            <Link href="/about-us" className={styles["amc-text-link"]}>
              Discover AMC Services Private Limited <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className={styles["amc-services-section"]} id="our-amc-services">
        <div className={styles["amc-section-label"] + " " + styles["amc-reveal"] + " " + styles["amc-reveal--fade"]}>
          02 / WHAT WE DO
        </div>

        <div className={styles["amc-section-heading"] + " " + styles["amc-reveal"] + " " + styles["amc-reveal--up"]}>
          <div>
            <span className={styles["amc-orange-label"]}>OUR EXPERTISE</span>
            <h2>
              Our AMC Services.
              <span> One Reliable Partner.</span>
            </h2>
          </div>

          <p>
            Explore our range of AMC services designed to support
            the safety, hygiene and maintenance needs of commercial
            and industrial establishments.
          </p>
        </div>

        <div className={styles["amc-service-list"]}>
          {services.length === 0 && <p>No published AMC services are available.</p>}
          {services.map((service, index) => (
            <article
              className={styles["amc-service-row"] + " " + styles["amc-reveal"] + " " + styles["amc-reveal--service"]}
              key={service.slug}
              style={{ "--delay": `${index * 100}ms` }}
            >
              <span className={styles["amc-service-number"]} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className={styles["amc-service-icon"]}>
                {service.icon && <img src={service.icon} alt="" loading="lazy" />}
              </div>

              <div className={styles["amc-service-copy"]}>
                <span className={styles["amc-service-tag"]}>{service.tag}</span>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>

              <Link
                href={`/services/${encodeURIComponent(service.slug)}`}
                className={styles["amc-service-link"]}
                aria-label={`Explore ${service.title}`}
              >
                <span>Explore Service</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className={styles["amc-industries"]}>
        <div className={styles["amc-industries-heading"] + " " + styles["amc-reveal"] + " " + styles["amc-reveal--right"]}>
          <div>
            <div className={styles["amc-section-label"]}>
              03 / INDUSTRIES WE SERVE
            </div>

            <h2>
              Supporting Businesses
              <span> Across Industries.</span>
            </h2>
          </div>

          <p>
            Our AMC service portfolio addresses the recurring
            maintenance needs of diverse commercial and industrial
            environments.
          </p>
        </div>

        <div className={styles["amc-industry-grid"]}>
          {industries.map((item, index) => (
            <div
              className={styles["amc-industry-card"] + " " + styles["amc-reveal"] + " " + styles["amc-reveal--flip"]}
              key={item.title}
              style={{ "--delay": `${index * 120}ms` }}
            >
              <span className={styles["amc-industry-number"]}>
                0{index + 1}
              </span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className={styles["amc-why"]}>
        <div className={styles["amc-why-heading"] + " " + styles["amc-reveal"] + " " + styles["amc-reveal--left"]}>
          <div className={styles["amc-section-label"]}>
            04 / WHY AMC SERVICES PRIVATE LIMITED
          </div>

          <h2>
            Maintenance Made
            <span> More Manageable.</span>
          </h2>

          <p>
            A structured approach to essential maintenance,
            service coordination and long-term business support.
          </p>
        </div>

        <div className={styles["amc-benefits-grid"]}>
          {benefits.map((item, index) => (
            <div
              className={styles["amc-benefit"] + " " + styles["amc-reveal"] + " " + styles["amc-reveal--blur"]}
              key={item[0]}
              style={{ "--delay": `${index * 110}ms` }}
            >
              <span>{item[0]}</span>
              <h3>{item[1]}</h3>
              <p>{item[2]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className={styles["amc-process"]}>
        <div className={styles["amc-section-label"] + " " + styles["amc-reveal"] + " " + styles["amc-reveal--fade"]}>
          05 / HOW WE WORK
        </div>

        <div className={styles["amc-process-heading"] + " " + styles["amc-reveal"] + " " + styles["amc-reveal--up"]}>
          <h2>
            A Clear Process.
            <span> Consistent Support.</span>
          </h2>

          <p>
            From understanding your requirements to ongoing
            service coordination, we keep the process structured.
          </p>
        </div>

        <div className={styles["amc-process-grid"]}>
          {process.map((step, index) => (
            <div
              className={styles["amc-process-step"] + " " + styles["amc-reveal"] + " " + styles["amc-reveal--process"]}
              key={step.no}
              style={{ "--delay": `${index * 150}ms` }}
            >
              <span className={styles["amc-process-number"]}>{step.no}</span>

              <div className={styles["amc-process-line"]}>
                <span />
              </div>

              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className={styles["amc-faq"]}>
        <div className={styles["amc-faq-heading"] + " " + styles["amc-reveal"] + " " + styles["amc-reveal--left"]}>
          <div className={styles["amc-section-label"]}>
            06 / COMMON QUESTIONS
          </div>

          <h2>
            Frequently Asked
            <span> Questions.</span>
          </h2>

          <p>
            Learn more about our AMC services and how we support
            commercial maintenance requirements.
          </p>
        </div>

        <div className={styles["amc-faq-list"]}>
          {faqs.map((faq, index) => (
            <details
              className={styles["amc-faq-item"] + " " + styles["amc-reveal"] + " " + styles["amc-reveal--faq"]}
              key={faq.q}
              style={{ "--delay": `${index * 100}ms` }}
            >
              <summary>
                <span className={styles["amc-faq-index"]}>
                  0{index + 1}
                </span>
                <strong>{faq.q}</strong>
                <span className={styles["amc-faq-toggle"]}>+</span>
              </summary>

              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className={styles["amc-final-cta"]}>
        <div className={styles["amc-cta-content"] + " " + styles["amc-reveal"] + " " + styles["amc-reveal--clip"]}>
          <span>LET'S TAKE CARE OF YOUR BUSINESS</span>

          <h2>
            Focus on Growing.
            <br />
            <em>We'll Help with the Maintenance.</em>
          </h2>

          <p>
            Discuss your maintenance requirements with AMC Services Private Limited
            and explore a suitable AMC service plan for your business.
          </p>

          <Link href="/contact" className={styles["amc-cta-button"]}>
            Get Your AMC Quote <span>↗</span>
          </Link>
        </div>

        <div className={styles["amc-cta-watermark"] + " " + styles["amc-reveal"] + " " + styles["amc-reveal--zoom"]}>
          AMC
        </div>
      </section>

    </div>
  );
}