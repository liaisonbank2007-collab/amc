"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

function LocationIcon() {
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
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export default function LocationDirectory({
  locations = [],
}) {
  const [search, setSearch] = useState("");
  const [selectedState, setSelectedState] = useState("all");

  const states = useMemo(() => {
    return [
      ...new Set(locations.map((location) => location.state)),
    ].sort();
  }, [locations]);

  const filteredLocations = useMemo(() => {
    const query = search.trim().toLowerCase();

    return locations.filter((location) => {
      const areas = location.regions.flatMap(
        (region) => region.areas || []
      );

      const searchableText = [
        location.name,
        location.state,
        location.country,
        ...areas,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableText.includes(query);

      const matchesState =
        selectedState === "all" ||
        location.state === selectedState;

      return matchesSearch && matchesState;
    });
  }, [locations, search, selectedState]);

  const groupedLocations = useMemo(() => {
    return filteredLocations.reduce((groups, location) => {
      const key = `${location.country} / ${location.state}`;

      if (!groups[key]) groups[key] = [];

      groups[key].push(location);

      return groups;
    }, {});
  }, [filteredLocations]);

  return (
    <main className="locationsDirectory">

      {/* HERO */}

      <section className="ldHero">
        <div className="ldHero__grid" />

        <div className="ldContainer">

          <nav
            className="ldBreadcrumb"
            aria-label="Breadcrumb"
          >
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/amc">AMC Services</Link>
            <span>/</span>
            <span aria-current="page">Locations</span>
          </nav>

          <motion.div
            className="ldHero__content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="ldTag">
              <span />
              Our Service Network
            </div>

            <h1>
              Local expertise.
              <em>Maintenance without boundaries.</em>
            </h1>

            <p>
              Discover comprehensive annual maintenance
              solutions for commercial, residential and
              industrial properties across our service locations.
            </p>

            {/* SEARCH */}

            <div className="ldSearch">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m16 16 5 5" />
              </svg>

              <input
                type="search"
                aria-label="Search service locations"
                placeholder="Search city, state or locality..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}

            </div>
          </motion.div>

          {/* NETWORK STATISTICS */}

          <div className="ldStats">

            <div>
              <strong>
                {String(locations.length).padStart(2, "0")}
              </strong>
              <span>Service Cities</span>
            </div>

            <div>
              <strong>
                {String(states.length).padStart(2, "0")}
              </strong>
              <span>States Covered</span>
            </div>

            <div>
              <strong>
                {locations.reduce(
                  (total, location) =>
                    total +
                    location.regions.reduce(
                      (count, region) =>
                        count + region.areas.length,
                      0
                    ),
                  0
                )}
              </strong>
              <span>Listed Localities</span>
            </div>

            <div>
              <strong>01</strong>
              <span>Maintenance Partner</span>
            </div>

          </div>

        </div>
      </section>

      {/* LOCATION DIRECTORY */}

      <section className="ldDirectory">

        <div className="ldContainer">

          <div className="ldDirectory__header">

            <div>
              <div className="ldKicker">
                <span>01</span>
                <i />
                Explore Locations
              </div>

              <h2>Find services in your city.</h2>

              <p>
                Select your location to explore available
                maintenance services.
              </p>
            </div>

            <select
              aria-label="Filter by state"
              value={selectedState}
              onChange={(e) =>
                setSelectedState(e.target.value)
              }
            >
              <option value="all">All States</option>

              {states.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>

          </div>

          <div className="ldResults">
            Showing {filteredLocations.length} of{" "}
            {locations.length} locations
          </div>

          {Object.entries(groupedLocations).map(
            ([group, cities]) => (
              <div className="ldGroup" key={group}>

                <div className="ldGroup__header">
                  <LocationIcon />
                  <h3>{group}</h3>
                  <span>{cities.length} cities</span>
                </div>

                <div className="ldCards">

                  {cities.map((location, index) => (
                    <motion.article
                      className="ldCard"
                      key={location.slug}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: Math.min(index * 0.08, 0.3),
                      }}
                    >

                      <div className="ldCard__top">

                        <div className="ldCard__icon">
                          <LocationIcon />
                        </div>

                        <span className="ldCard__number">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                      </div>

                      <div className="ldCard__location">
                        {location.state}, {location.country}
                      </div>

                      <h3>{location.name}</h3>

                      <p>{location.description}</p>

                      <div className="ldCard__areas">

                        {location.regions
                          .flatMap((region) => region.areas)
                          .slice(0, 5)
                          .map((area) => (
                            <span key={area}>{area}</span>
                          ))}

                      </div>

                      <div className="ldCard__footer">

                        <div>
                          <strong>
                            {location.serviceCount} Services
                          </strong>
                          <small>Explore maintenance options</small>
                        </div>

                        <Link
                          href={`/locations/${location.slug}`}
                          aria-label={`Explore AMC services in ${location.name}`}
                          className="ldCard__link"
                        >
                          ↗
                        </Link>

                      </div>

                    </motion.article>
                  ))}

                </div>
              </div>
            )
          )}

          {/* EMPTY STATE */}

          {!filteredLocations.length && (
            <div className="ldEmpty">

              <LocationIcon />

              <h3>No matching locations found.</h3>

              <p>
                Try another city, state or locality,
                or contact our team for service availability.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSelectedState("all");
                }}
              >
                View All Locations
              </button>

            </div>
          )}

        </div>
      </section>

      {/* CONTACT CTA */}

      <section className="ldContact">

        <div className="ldContainer ldContact__inner">

          <div>
            <div className="ldTag">
              <span />
              Expanding Our Network
            </div>

            <h2>
              Can't find
              <em>your location?</em>
            </h2>

            <p>
              Share your property location and maintenance
              requirements. Our team will help you confirm
              service availability.
            </p>
          </div>

          <Link
            href="/contact"
            className="ldContact__button"
          >
            Contact Our Team
            <span>↗</span>
          </Link>

        </div>
      </section>

    </main>
  );
}