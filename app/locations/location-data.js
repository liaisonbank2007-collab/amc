
/* =========================================================
   LIAISON BANK — LOCATION & SERVICE DATA
   Country, State, City and Service Architecture
========================================================= */

export const locations = {
  /* =====================================================
     INDIA
  ===================================================== */

  india: {
    name: "India",
    slug: "india",
    type: "country",
    state: "",
    country: "India",
    parent: null,
    published: true,

    title: "Annual Maintenance Contract Services in India",

    highlight: "Professional Maintenance. Reliable Operations.",

    description:
      "Explore comprehensive annual maintenance contract solutions for commercial, residential, hospitality and industrial properties across our supported locations in India.",

    introduction:
      "India's growing commercial infrastructure, residential developments and industrial facilities require structured preventive maintenance. Liaison Bank provides maintenance planning, inspections and operational support, currently focused on Mumbai and Navi Mumbai.",

    childLocations: ["mumbai", "navi-mumbai"],

    regions: [
      {
        name: "Maharashtra",
        areas: ["Mumbai", "Navi Mumbai"],
      },
    ],

    challenges: [
      {
        title: "Infrastructure Maintenance",
        description:
          "Structured preventive maintenance for commercial, residential and industrial infrastructure.",
      },
      {
        title: "Environmental Conditions",
        description:
          "Maintenance planning based on regional climate, humidity, rainfall and equipment exposure.",
      },
      {
        title: "Operational Compliance",
        description:
          "Maintenance documentation and support for applicable regulatory requirements.",
      },
      {
        title: "Multi-Location Management",
        description:
          "Coordinated maintenance planning across supported business locations.",
      },
    ],

    services: [
      "fire-safety-amc",
      "electrical-audit",
      "pest-control-amc",
      "water-tank-cleaning",
      "png-services",
      "license-renewal",
    ],

    faqs: [
      {
        question: "Where does Liaison Bank provide AMC services in India?",
        answer:
          "Our current service network focuses on Mumbai and Navi Mumbai. Contact our team to confirm availability in other cities.",
      },
      {
        question: "What AMC services are available?",
        answer:
          "Our service categories include fire safety, electrical audit, pest control, water tank cleaning, PNG infrastructure services and licence renewal support.",
      },
      {
        question: "Can businesses request multi-location AMC services?",
        answer:
          "Businesses can discuss maintenance requirements for multiple properties within our supported locations.",
      },
      {
        question: "How much does an AMC cost in India?",
        answer:
          "Pricing depends on property size, equipment quantity, maintenance frequency, location and service scope.",
      },
    ],
  },

  /* =====================================================
     MUMBAI
  ===================================================== */

  mumbai: {
    name: "Mumbai",
    slug: "mumbai",
    type: "city",
    state: "Maharashtra",
    country: "India",
    parent: "india",
    published: true,

    title: "Annual Maintenance Contract Services in Mumbai",

    highlight: "Built for Mumbai. Managed by Experts.",

    description:
      "Comprehensive maintenance solutions for commercial properties, residential societies, restaurants and industrial facilities in Mumbai.",

    introduction:
      "Mumbai's dense commercial infrastructure, high-rise residential buildings, coastal humidity and seasonal monsoon conditions create distinct maintenance requirements. Liaison Bank helps property owners plan preventive maintenance, inspections and ongoing operational support.",

    regions: [
      {
        name: "South Mumbai",
        areas: [
          "Colaba",
          "Fort",
          "Churchgate",
          "Nariman Point",
          "Marine Lines",
          "Cuffe Parade",
        ],
      },
      {
        name: "Central Mumbai",
        areas: [
          "Dadar",
          "Worli",
          "Lower Parel",
          "Parel",
          "Byculla",
          "Prabhadevi",
        ],
      },
      {
        name: "Western Mumbai",
        areas: [
          "Bandra",
          "Khar",
          "Santacruz",
          "Vile Parle",
          "Andheri",
          "Jogeshwari",
          "Goregaon",
          "Malad",
          "Kandivali",
          "Borivali",
          "Dahisar",
        ],
      },
      {
        name: "Eastern Mumbai",
        areas: [
          "Kurla",
          "Chembur",
          "Ghatkopar",
          "Powai",
          "Vikhroli",
          "Bhandup",
          "Mulund",
        ],
      },
    ],

    challenges: [
      {
        title: "Monsoon Preparedness",
        description:
          "Preventive inspections to identify moisture-related damage, water ingress and electrical risks before heavy rainfall.",
      },
      {
        title: "Coastal Humidity",
        description:
          "Maintenance planning to address corrosion, moisture exposure and equipment deterioration.",
      },
      {
        title: "High-Rise Infrastructure",
        description:
          "Structured maintenance of essential building systems based on equipment and property requirements.",
      },
      {
        title: "Operational Compliance",
        description:
          "Inspection records, maintenance schedules and support for applicable regulatory requirements.",
      },
    ],

    services: [
      "fire-safety-amc",
      "electrical-audit",
      "pest-control-amc",
      "water-tank-cleaning",
      "png-services",
      "license-renewal",
    ],

    faqs: [
      {
        question: "What AMC services are available in Mumbai?",
        answer:
          "Liaison Bank offers fire safety, electrical audit, pest control, water tank cleaning, PNG infrastructure services and licence renewal support.",
      },
      {
        question: "How much does an AMC contract cost in Mumbai?",
        answer:
          "Pricing depends on property size, equipment quantity, maintenance frequency and selected service scope.",
      },
      {
        question: "Do you provide AMC services for housing societies?",
        answer:
          "Maintenance plans can be prepared for residential societies, commercial buildings and other eligible properties.",
      },
      {
        question: "How can I request a site assessment?",
        answer:
          "Contact our team with your property location and maintenance requirements to discuss a site assessment.",
      },
    ],
  },

  /* =====================================================
     NAVI MUMBAI
  ===================================================== */

  "navi-mumbai": {
    name: "Navi Mumbai",
    slug: "navi-mumbai",
    type: "city",
    state: "Maharashtra",
    country: "India",
    parent: "india",
    published: true,

    title: "Annual Maintenance Contract Services in Navi Mumbai",

    highlight: "Reliable Maintenance. Local Expertise.",

    description:
      "Preventive maintenance solutions for residential societies, IT parks, commercial offices and industrial facilities in Navi Mumbai.",

    introduction:
      "Navi Mumbai has planned residential townships, commercial developments, IT parks and industrial estates. These properties require maintenance programmes tailored to their equipment, occupancy and operational requirements.",

    regions: [
      {
        name: "Northern Navi Mumbai",
        areas: [
          "Airoli",
          "Rabale",
          "Ghansoli",
          "Kopar Khairane",
          "Mahape",
        ],
      },
      {
        name: "Central Navi Mumbai",
        areas: [
          "Vashi",
          "Sanpada",
          "Turbhe",
          "Juinagar",
        ],
      },
      {
        name: "Southern Navi Mumbai",
        areas: [
          "Nerul",
          "Seawoods",
          "CBD Belapur",
        ],
      },
      {
        name: "Extended Navi Mumbai",
        areas: [
          "Kharghar",
          "Kamothe",
          "Kalamboli",
          "Panvel",
          "Taloja",
          "Ulwe",
        ],
      },
    ],

    challenges: [
      {
        title: "Industrial Infrastructure",
        description:
          "Preventive maintenance planning for industrial equipment and essential safety systems.",
      },
      {
        title: "IT Parks & Commercial Buildings",
        description:
          "Scheduled inspections to support reliable operations and minimise equipment downtime.",
      },
      {
        title: "Residential Townships",
        description:
          "Maintenance planning for shared infrastructure and essential building facilities.",
      },
      {
        title: "Monsoon Preparedness",
        description:
          "Inspection of equipment exposed to moisture, heavy rainfall and water ingress.",
      },
    ],

    services: [
      "fire-safety-amc",
      "electrical-audit",
      "pest-control-amc",
      "water-tank-cleaning",
      "png-services",
      "license-renewal",
    ],

    faqs: [
      {
        question: "Do you provide AMC services in Navi Mumbai?",
        answer:
          "Contact Liaison Bank to confirm service availability and maintenance requirements for your property.",
      },
      {
        question: "Can residential societies request an AMC?",
        answer:
          "Maintenance plans can be prepared based on the society's equipment, infrastructure and service requirements.",
      },
      {
        question: "Are AMC services available for IT parks?",
        answer:
          "Maintenance requirements can be assessed for commercial offices, IT parks and business facilities.",
      },
      {
        question: "How is AMC pricing calculated?",
        answer:
          "Pricing depends on equipment quantity, property size, service scope and maintenance frequency.",
      },
    ],
  },

  /* =====================================================
     THANE — FUTURE LOCATION
  ===================================================== */

  thane: {
    name: "Thane",
    slug: "thane",
    type: "city",
    state: "Maharashtra",
    country: "India",
    parent: "india",
    published: false,

    title: "Annual Maintenance Contract Services in Thane",

    highlight: "Structured Maintenance Solutions.",

    description:
      "Proposed maintenance solutions for residential and commercial properties in Thane.",

    introduction:
      "Thane is a growing residential and commercial market with diverse property maintenance requirements. Service availability is subject to confirmation.",

    regions: [
      {
        name: "Thane West",
        areas: [
          "Majiwada",
          "Manpada",
          "Kolshet",
          "Ghodbunder Road",
          "Wagle Estate",
        ],
      },
      {
        name: "Thane East",
        areas: ["Kopri"],
      },
    ],

    challenges: [],
    services: [],
    faqs: [],
  },

  /* =====================================================
     PUNE — FUTURE LOCATION
  ===================================================== */

  pune: {
    name: "Pune",
    slug: "pune",
    type: "city",
    state: "Maharashtra",
    country: "India",
    parent: "india",
    published: false,

    title: "Annual Maintenance Contract Services in Pune",

    highlight: "Maintenance for Modern Infrastructure.",

    description:
      "Proposed maintenance solutions for residential, commercial and industrial properties in Pune.",

    introduction:
      "Pune's commercial developments, residential townships and technology parks have diverse maintenance requirements. Service availability is subject to confirmation.",

    regions: [
      {
        name: "Central Pune",
        areas: [
          "Shivajinagar",
          "Deccan",
          "Camp",
          "Swargate",
        ],
      },
      {
        name: "Western Pune",
        areas: [
          "Baner",
          "Balewadi",
          "Aundh",
          "Wakad",
          "Hinjawadi",
        ],
      },
      {
        name: "Eastern Pune",
        areas: [
          "Kharadi",
          "Viman Nagar",
          "Hadapsar",
          "Magarpatta",
        ],
      },
    ],

    challenges: [],
    services: [],
    faqs: [],
  },
};

/* =========================================================
   SERVICE CONFIGURATIONS
========================================================= */

export const services = {
  /* =====================================================
     01 — FIRE SAFETY AMC
  ===================================================== */

  "fire-safety-amc": {
    name: "Fire Safety AMC",
    number: "01",
    icon: "fire",

    description:
      "Preventive maintenance and inspection of essential fire protection systems.",

    locations: {
      india: {
        published: true,

        introduction:
          "Fire protection maintenance supports the safety of commercial buildings, residential societies, restaurants and industrial facilities. Liaison Bank provides structured fire safety maintenance across its supported locations in India.",

        scope: [
          "Fire extinguisher inspection",
          "Fire alarm system testing",
          "Fire hydrant system inspection",
          "Fire pump maintenance",
          "Preventive maintenance planning",
          "Fire safety documentation support",
        ],

        faqs: [
          {
            question: "Where are fire safety AMC services available?",
            answer:
              "Our current service locations include Mumbai and Navi Mumbai. Contact our team for additional location availability.",
          },
          {
            question: "How is fire safety AMC pricing calculated?",
            answer:
              "Pricing depends on installed equipment, property size, inspection frequency and agreed maintenance scope.",
          },
        ],
      },

      mumbai: {
        published: true,

        introduction:
          "Mumbai's high-rise buildings, commercial offices and restaurants require carefully planned fire protection maintenance. Coastal moisture and continuous building occupancy make regular equipment inspections particularly important.",

        scope: [
          "Fire extinguisher inspection",
          "Fire alarm system testing",
          "Fire hydrant system inspection",
          "Fire pump maintenance",
          "Fire safety documentation support",
          "Scheduled preventive maintenance",
        ],

        faqs: [
          {
            question: "Is fire safety AMC available for Mumbai restaurants?",
            answer:
              "Maintenance plans can be prepared according to installed fire protection equipment and applicable safety requirements.",
          },
          {
            question: "Does the AMC include fire safety certification?",
            answer:
              "Certification requirements depend on the property, applicable regulations and agreed contract scope.",
          },
        ],
      },

      "navi-mumbai": {
        published: true,

        introduction:
          "Navi Mumbai's IT parks, industrial estates, warehouses and residential townships require fire protection maintenance programmes suited to their installed equipment and occupancy patterns.",

        scope: [
          "Fire extinguisher inspection",
          "Fire alarm testing",
          "Fire hydrant inspection",
          "Fire pump maintenance",
          "Scheduled equipment inspections",
          "Fire safety documentation support",
        ],

        faqs: [
          {
            question: "Can IT parks request fire safety AMC?",
            answer:
              "Maintenance plans can be prepared according to the installed fire protection systems and property requirements.",
          },
          {
            question: "Is fire safety AMC available for residential societies?",
            answer:
              "Residential societies can request an assessment of their common fire protection infrastructure.",
          },
        ],
      },
    },
  },

  /* =====================================================
     02 — ELECTRICAL AUDIT
  ===================================================== */

  "electrical-audit": {
    name: "Electrical Audit",
    number: "02",
    icon: "electrical",

    description:
      "Electrical system inspections and preventive risk assessments.",

    locations: {
      india: {
        published: true,

        introduction:
          "Electrical safety assessments help property owners identify installation risks, equipment deterioration and maintenance requirements. Liaison Bank offers electrical audit support across its current service locations in India.",

        scope: [
          "Electrical panel inspection",
          "Thermal imaging assessment",
          "Earthing system inspection",
          "Electrical load assessment",
          "Electrical safety reporting",
          "Preventive maintenance recommendations",
        ],

        faqs: [
          {
            question: "What is included in an electrical audit?",
            answer:
              "The scope may include electrical panels, earthing systems, load assessment and safety reporting, depending on the installation.",
          },
          {
            question: "Where are electrical audit services available?",
            answer:
              "Current service coverage focuses on Mumbai and Navi Mumbai.",
          },
        ],
      },

      mumbai: {
        published: true,

        introduction:
          "Commercial buildings and residential properties in Mumbai can experience electrical risks associated with ageing installations, high equipment usage and monsoon-related moisture. Electrical audits help identify potential issues before they cause operational disruption.",

        scope: [
          "Electrical panel inspection",
          "Thermal imaging assessment",
          "Earthing system inspection",
          "Electrical load assessment",
          "Electrical safety reporting",
          "Preventive maintenance recommendations",
        ],

        faqs: [
          {
            question: "Can electrical audits be conducted before monsoon?",
            answer:
              "Pre-monsoon assessments can help identify electrical installations vulnerable to moisture and water ingress.",
          },
          {
            question: "Can commercial buildings request an electrical audit?",
            answer:
              "Audit requirements can be assessed according to the building's electrical infrastructure and equipment.",
          },
        ],
      },

      "navi-mumbai": {
        published: true,

        introduction:
          "Industrial estates, technology parks and commercial facilities in Navi Mumbai depend on reliable electrical infrastructure. Scheduled assessments help identify electrical distribution risks and maintenance priorities.",

        scope: [
          "Electrical distribution panel inspection",
          "Thermal imaging assessment",
          "Earthing system assessment",
          "Electrical load evaluation",
          "Electrical risk reporting",
          "Corrective maintenance recommendations",
        ],

        faqs: [
          {
            question: "Are electrical audits available for industrial facilities?",
            answer:
              "Audit scope can be discussed according to the facility's electrical infrastructure and operating requirements.",
          },
          {
            question: "Does an electrical audit include recommendations?",
            answer:
              "Identified observations and maintenance recommendations can be included in the agreed reporting scope.",
          },
        ],
      },
    },
  },

  /* =====================================================
     03 — PEST CONTROL AMC
  ===================================================== */

  "pest-control-amc": {
    name: "Pest Control AMC",
    number: "03",
    icon: "pest",

    description:
      "Scheduled pest management for commercial and residential properties.",

    locations: {
      india: {
        published: true,

        introduction:
          "Structured pest management helps commercial, residential and hospitality properties maintain hygienic environments. Treatment schedules are prepared according to pest activity, property conditions and operational requirements.",

        scope: [
          "Cockroach control",
          "Rodent management",
          "Gel baiting",
          "Pest activity monitoring",
          "Pest prevention recommendations",
          "Scheduled treatment visits",
        ],

        faqs: [
          {
            question: "What is pest control AMC?",
            answer:
              "It is a scheduled pest management programme based on property conditions, pest activity and agreed treatment frequency.",
          },
          {
            question: "Where are pest control services available?",
            answer:
              "Our current service network focuses on Mumbai and Navi Mumbai.",
          },
        ],
      },

      mumbai: {
        published: true,

        introduction:
          "Mumbai's humid climate, densely occupied buildings and food establishments create ongoing pest management requirements. Scheduled treatments and monitoring help businesses maintain hygienic premises.",

        scope: [
          "Cockroach control",
          "Rodent management",
          "Gel baiting",
          "Pest activity monitoring",
          "Structural proofing recommendations",
          "Scheduled treatment visits",
        ],

        faqs: [
          {
            question: "Is pest control AMC suitable for Mumbai restaurants?",
            answer:
              "Treatment schedules can be designed around restaurant operating hours, hygiene requirements and pest activity.",
          },
          {
            question: "How frequently is pest control required?",
            answer:
              "Treatment frequency depends on property conditions, pest activity and agreed maintenance requirements.",
          },
        ],
      },

      "navi-mumbai": {
        published: true,

        introduction:
          "Residential townships, commercial kitchens, warehouses and industrial facilities in Navi Mumbai require pest management programmes suited to their storage areas, occupancy and operational conditions.",

        scope: [
          "General pest management",
          "Cockroach control",
          "Rodent activity monitoring",
          "Gel baiting",
          "Pest entry-point assessment",
          "Scheduled preventive treatments",
        ],

        faqs: [
          {
            question: "Is pest control available for Navi Mumbai societies?",
            answer:
              "Pest management programmes can be discussed for common areas and eligible residential properties.",
          },
          {
            question: "Can warehouses request pest control AMC?",
            answer:
              "Treatment requirements can be assessed according to storage conditions, pest activity and operational needs.",
          },
        ],
      },
    },
  },

  /* =====================================================
     04 — WATER TANK CLEANING
  ===================================================== */

  "water-tank-cleaning": {
    name: "Water Tank Cleaning",
    number: "04",
    icon: "water",

    description:
      "Planned cleaning and maintenance of building water storage systems.",

    locations: {
      india: {
        published: true,

        introduction:
          "Water storage systems require scheduled cleaning to manage sediment accumulation and hygiene concerns. Liaison Bank offers water tank cleaning services across its supported locations in India.",

        scope: [
          "Overhead tank cleaning",
          "Underground tank cleaning",
          "Sediment removal",
          "Internal surface cleaning",
          "Tank disinfection",
          "Cleaning documentation",
        ],

        faqs: [
          {
            question: "How often should water tanks be cleaned?",
            answer:
              "Cleaning frequency depends on water quality, tank conditions, usage and applicable requirements.",
          },
          {
            question: "Are water tank cleaning services available nationwide?",
            answer:
              "Current service coverage focuses on Mumbai and Navi Mumbai. Contact our team for other locations.",
          },
        ],
      },

      mumbai: {
        published: true,

        introduction:
          "Residential societies and commercial buildings in Mumbai depend on overhead and underground water storage tanks. Regular cleaning helps manage sediment accumulation and hygiene concerns, particularly around the monsoon season.",

        scope: [
          "Overhead tank cleaning",
          "Underground tank cleaning",
          "Sediment removal",
          "Internal surface cleaning",
          "Tank disinfection",
          "Cleaning documentation",
        ],

        faqs: [
          {
            question: "Can you clean underground tanks in Mumbai societies?",
            answer:
              "Cleaning requirements are assessed according to tank capacity, accessibility and site safety conditions.",
          },
          {
            question: "Can tank cleaning be scheduled before monsoon?",
            answer:
              "Cleaning schedules can be planned according to property requirements and tank accessibility.",
          },
        ],
      },

      "navi-mumbai": {
        published: true,

        introduction:
          "Large residential complexes, commercial buildings and industrial properties in Navi Mumbai often rely on shared water storage infrastructure. Scheduled cleaning supports the maintenance of these systems.",

        scope: [
          "Society water tank cleaning",
          "Overhead storage tank cleaning",
          "Underground reservoir cleaning",
          "Sediment and sludge removal",
          "Tank disinfection",
          "Maintenance record support",
        ],

        faqs: [
          {
            question: "Can large housing societies request tank cleaning?",
            answer:
              "Cleaning plans can be assessed according to tank capacity, access conditions and water supply requirements.",
          },
          {
            question: "How is tank cleaning priced?",
            answer:
              "Pricing depends on tank capacity, quantity, accessibility and agreed cleaning scope.",
          },
        ],
      },
    },
  },

  /* =====================================================
     05 — PNG INFRASTRUCTURE SERVICES
  ===================================================== */

  "png-services": {
    name: "PNG Infrastructure Services",
    number: "05",
    icon: "gas",

    description:
      "Inspection and maintenance support for piped natural gas infrastructure.",

    locations: {
      india: {
        published: true,

        introduction:
          "Commercial kitchens and eligible business facilities require safe and reliable piped natural gas infrastructure. Inspection and maintenance coordination must follow applicable gas supplier and safety requirements.",

        scope: [
          "Gas infrastructure condition assessment",
          "Gas pipeline inspection support",
          "Leak detection assessment",
          "Gas valve inspection support",
          "Authorised maintenance coordination",
          "Safety documentation support",
        ],

        faqs: [
          {
            question: "What are PNG infrastructure services?",
            answer:
              "Services may include infrastructure assessment, inspection support and authorised maintenance coordination.",
          },
          {
            question: "Where are PNG services available?",
            answer:
              "Contact our team to confirm availability in Mumbai and Navi Mumbai and the applicable gas supplier requirements.",
          },
        ],
      },

      mumbai: {
        published: true,

        introduction:
          "Restaurants and commercial kitchens in Mumbai require safe and reliable gas infrastructure. Planned inspections and authorised maintenance coordination help identify potential gas system concerns.",

        scope: [
          "Gas pipeline inspection support",
          "Leak detection assessment",
          "Gas valve inspection support",
          "Infrastructure condition assessment",
          "Authorised maintenance coordination",
          "Safety documentation support",
        ],

        faqs: [
          {
            question: "Are PNG services available for commercial kitchens?",
            answer:
              "Service scope is assessed according to installed infrastructure and applicable gas supplier requirements.",
          },
          {
            question: "Can restaurants request PNG maintenance support?",
            answer:
              "Restaurants can discuss their gas infrastructure requirements and authorised service options.",
          },
        ],
      },

      "navi-mumbai": {
        published: true,

        introduction:
          "Restaurants, hospitality properties and commercial kitchens in Navi Mumbai require gas infrastructure assessments suited to their installations, equipment and applicable safety requirements.",

        scope: [
          "Commercial gas infrastructure assessment",
          "Gas pipeline inspection support",
          "Gas valve inspection support",
          "Leak detection assessment",
          "Authorised maintenance coordination",
          "Gas safety documentation support",
        ],

        faqs: [
          {
            question: "Can hotels request PNG infrastructure services?",
            answer:
              "Service requirements can be assessed according to installed gas infrastructure and applicable authorisations.",
          },
          {
            question: "Are PNG services available for Navi Mumbai restaurants?",
            answer:
              "Contact our team to confirm location availability and gas supplier requirements.",
          },
        ],
      },
    },
  },

  /* =====================================================
     06 — LICENCE RENEWAL
  ===================================================== */

  "license-renewal": {
    name: "Licence Renewal Services",
    number: "06",
    icon: "document",

    description:
      "Licence tracking, documentation and renewal coordination.",

    locations: {
      india: {
        published: true,

        introduction:
          "Businesses in India may require different licences and operational permissions depending on their activities and jurisdiction. Structured licence tracking helps businesses manage documentation and renewal timelines.",

        scope: [
          "Licence validity tracking",
          "Renewal documentation support",
          "Applicable licence coordination",
          "Compliance record management",
          "Renewal schedule planning",
          "Application assistance",
        ],

        faqs: [
          {
            question: "What is licence renewal support?",
            answer:
              "It includes assistance with licence tracking, documentation and applicable renewal procedures.",
          },
          {
            question: "Does licence renewal assistance guarantee approval?",
            answer:
              "No. Approvals depend on the relevant authorities, applicable requirements and submitted documentation.",
          },
        ],
      },

      mumbai: {
        published: true,

        introduction:
          "Mumbai businesses may require municipal, health, trade and other operational permissions depending on their activities. Structured licence tracking helps businesses prepare documentation and manage renewal timelines.",

        scope: [
          "Licence validity tracking",
          "Renewal documentation support",
          "Municipal licence coordination",
          "Health permit assistance",
          "Compliance record management",
          "Renewal schedule planning",
        ],

        faqs: [
          {
            question: "Can you assist with Mumbai municipal licence renewals?",
            answer:
              "Assistance depends on the licence category, business activity and applicable municipal requirements.",
          },
          {
            question: "Can restaurants request licence renewal assistance?",
            answer:
              "Restaurants can discuss their existing licences, documentation and renewal requirements.",
          },
        ],
      },

      "navi-mumbai": {
        published: true,

        introduction:
          "Commercial establishments, restaurants and industrial businesses in Navi Mumbai may require operational permissions from different authorities. Licence tracking and documentation support help businesses prepare for applicable renewal procedures.",

        scope: [
          "Business licence tracking",
          "Renewal documentation preparation",
          "Applicable municipal licence coordination",
          "Health permit assistance",
          "Compliance documentation management",
          "Renewal deadline planning",
        ],

        faqs: [
          {
            question: "Can you assist with NMMC licence renewals?",
            answer:
              "Assistance depends on the property jurisdiction, licence category and applicable authority requirements.",
          },
          {
            question: "Can industrial businesses request renewal support?",
            answer:
              "Businesses can discuss their existing permissions, documentation and applicable renewal requirements.",
          },
        ],
      },
    },
  },
};

/* =========================================================
   HELPER FUNCTIONS
========================================================= */

/**
 * Get a published location by slug.
 */

export function getLocation(city) {
  if (typeof city !== "string") return null;

  if (!Object.prototype.hasOwnProperty.call(locations, city)) {
    return null;
  }

  const location = locations[city];

  return location?.published ? location : null;
}

/**
 * Get a published location-specific service.
 */

export function getLocationService(city, serviceSlug) {
  const location = getLocation(city);

  if (
    !location ||
    typeof serviceSlug !== "string" ||
    !Object.prototype.hasOwnProperty.call(services, serviceSlug)
  ) {
    return null;
  }

  const service = services[serviceSlug];

  const localContent = service?.locations?.[city];

  if (
    !location.services?.includes(serviceSlug) ||
    !localContent?.published
  ) {
    return null;
  }

  return {
    ...service,
    ...localContent,
    slug: serviceSlug,
    locationSlug: city,
    locationName: location.name,
  };
}

/**
 * Get all published services for a location.
 */

export function getPublishedServices(city) {
  const location = getLocation(city);

  if (!location) return [];

  return (location.services || [])
    .map((slug) => getLocationService(city, slug))
    .filter(Boolean);
}

/**
 * Get all published locations.
 */

export function getPublishedLocations() {
  return Object.values(locations).filter(
    (location) => location.published
  );
}

/**
 * Get published countries.
 */

export function getPublishedCountries() {
  return getPublishedLocations().filter(
    (location) => location.type === "country"
  );
}

/**
 * Get published cities.
 */

export function getPublishedCities(country = null) {
  return getPublishedLocations().filter(
    (location) =>
      location.type === "city" &&
      (!country || location.country === country)
  );
}

/**
 * Get child locations of a country or parent location.
 */

export function getChildLocations(parentSlug) {
  return getPublishedLocations().filter(
    (location) => location.parent === parentSlug
  );
}

/**
 * Get all published location-service combinations.
 * Useful for sitemap and generateStaticParams.
 */

export function getPublishedLocationServices() {
  return getPublishedLocations().flatMap((location) =>
    getPublishedServices(location.slug).map((service) => ({
      city: location.slug,
      service: service.slug,
    }))
  );
}

/**
 * Get all published location URLs.
 */

export function getLocationPaths() {
  return getPublishedLocations().map(
    (location) => `/locations/${location.slug}`
  );
}

/**
 * Get all published service URLs.
 */

export function getLocationServicePaths() {
  return getPublishedLocationServices().map(
    ({ city, service }) =>
      `/locations/${city}/${service}`
  );
}
