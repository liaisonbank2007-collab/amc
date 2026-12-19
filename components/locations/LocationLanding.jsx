import Link from "next/link";
// import AMCNavbar from "@/components/Navbar/Navbar.jsx";

import {
  getPublishedServices,
} from "@/app/locations/location-data";

import "@/app/locations/location.scss";

const process = [
  {
    number: "01",
    title: "Site Assessment",
    description: "Understand your property and equipment requirements.",
  },
  {
    number: "02",
    title: "AMC Planning",
    description: "Prepare a maintenance scope based on your site.",
  },
  {
    number: "03",
    title: "Scheduled Maintenance",
    description: "Perform agreed inspections and preventive servicing.",
  },
  {
    number: "04",
    title: "Reports & Support",
    description: "Maintain service records and ongoing recommendations.",
  },
];

const industries = [
  "Commercial Offices",
  "Residential Societies",
  "Hotels & Restaurants",
  "Industrial Facilities",
  "Retail Establishments",
  "Educational Institutions",
];

function ServiceIcon({ type }) {
  const paths = {
    fire: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-3-3-4-1-9 1 4 5 5 7 9a7 7 0 1 1-12 1",
    electrical: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
    pest: "M12 2v4M12 18v4M4 8l4 2M16 14l4 2M4 16l4-2M16 10l4-2M8 8h8v8H8z",
    water: "M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z",
    gas: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
    document: "M6 3h9l5 5v13H6zM14 3v6h6M9 13h8M9 17h8",
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[type] || paths.document} />
    </svg>
  );
}

function SectionHeading({ number, label, title, description }) {
  return (
    <div className="locSectionHeading">
      <div className="locKicker">
        <span>{number}</span>
        <i />
        {label}
      </div>

      <h2>{title}</h2>

      {description && <p>{description}</p>}
    </div>
  );
}

export default function LocationLanding({
  location,
  service = null,
}) {
  const localServices = getPublishedServices(location.slug);

  const title = service
    ? `${service.name} in ${location.name}`
    : location.title;

  const introduction = service
    ? service.introduction
    : location.introduction;

  const faqs = service ? service.faqs : location.faqs;

  return (
    <>
      {/* <AMCNavbar /> */}

      <main className="locationPage">

        {/* HERO SECTION */}

        <section className="locHero">
          <div className="locHero__grid" />

          <div className="locContainer">

            <nav
              className="locBreadcrumb"
              aria-label="Breadcrumb"
            >
              <Link href="/">Home</Link>
              <span>/</span>

              <Link href="/amc">AMC Services</Link>
              <span>/</span>

              {service ? (
                <>
                  <Link href={`/locations/${location.slug}`}>
                    {location.name}
                  </Link>
                  <span>/</span>
                  <span aria-current="page">{service.name}</span>
                </>
              ) : (
                <span aria-current="page">{location.name}</span>
              )}
            </nav>

            <div className="locHero__inner">

              <div className="locHero__content">

                <div className="locTag">
                  <span />
                  {location.name}, {location.state}
                </div>

                <h1>
                  {service
                    ? service.name
                    : "Annual Maintenance Contract Services"}

                  <em>in {location.name}.</em>
                </h1>

                <p>
                  {service
                    ? service.description
                    : location.description}
                </p>

                <div className="locHero__actions">

                  <Link
                    href="/contact"
                    className="locBtn locBtn--primary"
                  >
                    Request AMC Quote
                    <span>↗</span>
                  </Link>

                  <a
                    href="#services"
                    className="locBtn locBtn--outline"
                  >
                    Explore Services
                    <span>↓</span>
                  </a>

                </div>

                <div className="locHero__features">
                  <span>✓ Preventive Maintenance</span>
                  <span>✓ Site-Based Planning</span>
                  <span>✓ Structured Reporting</span>
                </div>

              </div>

              {/* LOCATION VISUAL */}

              <div className="locHero__visual">

                <div className="locVisual__ring locVisual__ring--outer" />
                <div className="locVisual__ring locVisual__ring--inner" />

                <div className="locVisual__center">

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    aria-hidden="true"
                  >
                    <path d="M12 22s7-6 7-13a7 7 0 1 0-14 0c0 7 7 13 7 13z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>

                  <strong>{location.name}</strong>
                  <small>Maintenance Network</small>

                </div>

                {location.regions.map((region, index) => (
                  <div
                    key={region.name}
                    className={`locVisual__node locVisual__node--${index + 1}`}
                  >
                    <span className="locVisual__dot" />
                    <strong>{region.name}</strong>
                    <small>{region.areas.length} localities</small>
                  </div>
                ))}

                <div className="locVisual__caption">
                  LOCAL MAINTENANCE SOLUTIONS
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* SECTION NAVIGATION */}

        <nav
          className="locNav"
          aria-label="Page sections"
        >
          <div className="locContainer">
            <a href="#overview">Overview</a>
            <a href="#services">Services</a>
            <a href="#coverage">Coverage</a>
            <a href="#industries">Industries</a>
            <a href="#process">Our Process</a>
            <a href="#faq">FAQs</a>

            <Link
              href="/contact"
              className="locNav__cta"
            >
              Get a Quote ↗
            </Link>
          </div>
        </nav>

        {/* INTRODUCTION */}

        <section
          id="overview"
          className="locSection locIntro"
        >
          <div className="locContainer locIntro__grid">

            <SectionHeading
              number="01"
              label="Local Expertise"
              title={`Maintenance designed for ${location.name}.`}
            />

            <div className="locIntro__body">
              <p>{introduction}</p>

              <Link
                href="/amc"
                className="locTextLink"
              >
                Discover our AMC solutions ↗
              </Link>
            </div>

          </div>
        </section>

        {/* LOCAL CHALLENGES */}

        {!service && (
          <section className="locSection locChallenges">

            <div className="locContainer">

              <SectionHeading
                number="02"
                label="Local Challenges"
                title={`Understanding ${location.name}'s maintenance needs.`}
                description="Maintenance planning based on local infrastructure, environmental conditions and property requirements."
              />

              <div className="locChallenges__grid">

                {location.challenges.map((item, index) => (
                  <article
                    className="locChallengeCard"
                    key={item.title}
                  >
                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                ))}

              </div>
            </div>
          </section>
        )}

        {/* SERVICES */}

        <section
          id="services"
          className="locSection locServices"
        >
          <div className="locContainer">

            <SectionHeading
              number="03"
              label="Maintenance Solutions"
              title={
                service
                  ? `${service.name} — Service Scope`
                  : `Our AMC services in ${location.name}`
              }
            />

            {service ? (
              <div className="locScopeGrid">

                {service.scope.map((item, index) => (
                  <article
                    className="locScopeCard"
                    key={item}
                  >
                    <span>0{index + 1}</span>
                    <h3>{item}</h3>
                    <div>✓</div>
                  </article>
                ))}

              </div>
            ) : (
              <div className="locServices__grid">

                {localServices.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/locations/${location.slug}/${item.slug}`}
                    className="locServiceCard"
                  >
                    <div className="locServiceCard__top">

                      <div className="locServiceCard__icon">
                        <ServiceIcon type={item.icon} />
                      </div>

                      <span>{item.number}</span>
                    </div>

                    <h3>
                      {item.name}
                      <small>in {location.name}</small>
                    </h3>

                    <p>{item.description}</p>

                    <div className="locServiceCard__bottom">
                      Explore Service
                      <span>↗</span>
                    </div>

                  </Link>
                ))}

              </div>
            )}

          </div>
        </section>

        {/* LOCATION COVERAGE */}

        <section
          id="coverage"
          className="locSection locCoverage"
        >
          <div className="locContainer">

            <SectionHeading
              number="04"
              label="Service Coverage"
              title={`Maintenance enquiries across ${location.name}.`}
              description="Contact our team to confirm service availability for your property."
            />

            <div className="locCoverage__grid">

              {location.regions.map((region, index) => (
                <article
                  className="locRegionCard"
                  key={region.name}
                >
                  <div className="locRegionCard__header">
                    <span>0{index + 1}</span>
                    <h3>{region.name}</h3>
                  </div>

                  <div className="locRegionCard__areas">
                    {region.areas.map((area) => (
                      <span key={area}>{area}</span>
                    ))}
                  </div>

                </article>
              ))}

            </div>
          </div>
        </section>

        {/* INDUSTRIES */}

        <section
          id="industries"
          className="locSection locIndustries"
        >
          <div className="locContainer">

            <SectionHeading
              number="05"
              label="Industries"
              title="Different properties. One maintenance partner."
            />

            <div className="locIndustries__grid">

              {industries.map((industry, index) => (
                <div
                  className="locIndustryCard"
                  key={industry}
                >
                  <span>0{index + 1}</span>
                  <h3>{industry}</h3>
                  <span>↗</span>
                </div>
              ))}

            </div>
          </div>
        </section>

        {/* PROCESS */}

        <section
          id="process"
          className="locSection locProcess"
        >
          <div className="locContainer">

            <SectionHeading
              number="06"
              label="Our Approach"
              title="A structured approach to maintenance."
            />

            <div className="locProcess__grid">

              {process.map((step) => (
                <article
                  className="locProcessCard"
                  key={step.number}
                >
                  <span>{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}

            </div>
          </div>
        </section>

        {/* FAQ */}

        <section
          id="faq"
          className="locSection locFaq"
        >
          <div className="locContainer locFaq__grid">

            <SectionHeading
              number="07"
              label="Frequently Asked Questions"
              title={`Your questions about AMC in ${location.name}.`}
            />

            <div className="locFaq__items">

              {faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>
                    {faq.question}
                    <span>+</span>
                  </summary>

                  <p>{faq.answer}</p>
                </details>
              ))}

            </div>
          </div>
        </section>

        {/* RELATED SERVICES */}

        {service && (
          <section className="locSection locRelated">
            <div className="locContainer">

              <SectionHeading
                number="08"
                label="Related Solutions"
                title={`More maintenance services in ${location.name}`}
              />

              <div className="locRelated__grid">

                {localServices
                  .filter((item) => item.slug !== service.slug)
                  .map((item) => (
                    <Link
                      key={item.slug}
                      href={`/locations/${location.slug}/${item.slug}`}
                    >
                      {item.name}
                      <span>↗</span>
                    </Link>
                  ))}

              </div>
            </div>
          </section>
        )}

        {/* FINAL CTA */}

        <section className="locFinal">

          <div className="locContainer locFinal__inner">

            <div>
              <div className="locTag">
                <span />
                Liaison Bank AMC
              </div>

              <h2>
                Let's maintain your
                <em>property in {location.name}.</em>
              </h2>

              <p>
                Discuss your maintenance requirements with our team
                and request a tailored AMC quotation.
              </p>
            </div>

            <div className="locFinal__actions">

              <Link
                href="/contact"
                className="locBtn locBtn--primary"
              >
                Talk To Our Team ↗
              </Link>

              <a
                href="tel:+919769458515"
                className="locBtn locBtn--outline"
              >
                Call Us →
              </a>

            </div>
          </div>
        </section>

      </main>
    </>
  );
}