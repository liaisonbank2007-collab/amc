const commercialPropertyTypes = [
  {
    name: "Restaurants, Cafés & QSRs",
    slug: "restaurants-cafes-qsrs",
    description:
      "Consistent attention to kitchen hygiene, fire safety, electrical infrastructure and water storage facilities.",
    services: [
      "Commercial kitchen pest control and preventive treatments.",
      "Fire extinguisher inspection and refilling support.",
      "Electrical inspections and maintenance support.",
      "Commercial water tank cleaning.",
      "Assistance with applicable food business licensing and renewals.",
      "Scheduled maintenance planning.",
    ],
    idealFor:
      "Restaurants, cafés, fast-food outlets, cloud kitchens, food courts, takeaway outlets and multi-outlet restaurant chains.",
  },
  {
    name: "Hotels, Resorts & Hospitality",
    slug: "hotels-resorts-hospitality",
    description:
      "Regular maintenance to deliver a safe and comfortable guest experience.",
    services: [
      "Fire safety equipment maintenance.",
      "Electrical inspection and maintenance.",
      "Pest control for guest rooms, kitchens and common areas.",
      "Water tank cleaning and hygiene maintenance.",
      "Applicable licence renewal and documentation assistance.",
      "Planned maintenance coordination.",
    ],
    idealFor:
      "Hotels, resorts, boutique hotels, serviced apartments, guest houses and hospitality properties.",
  },
  {
    name: "Banquet Halls & Convention Centres",
    slug: "banquet-halls-convention-centres",
    description:
      "Reliable maintenance and safety arrangements for large gatherings and events.",
    services: [
      "Fire extinguisher maintenance and refilling.",
      "Fire safety inspection coordination.",
      "Electrical audit and maintenance support.",
      "Pest control for dining, kitchen and event spaces.",
      "Water tank cleaning.",
      "Applicable licensing and renewal assistance.",
    ],
    idealFor:
      "Banquet halls, wedding venues, convention centres, event spaces, party halls and exhibition venues.",
  },
  {
    name: "Hospitals, Clinics & Nursing Homes",
    slug: "hospitals-clinics-nursing-homes",
    description:
      "Carefully planned maintenance for hygienic environments, safe infrastructure and uninterrupted operations.",
    services: [
      "Preventive pest control treatments.",
      "Water tank cleaning and maintenance.",
      "Electrical inspection and maintenance support.",
      "Fire extinguisher maintenance.",
      "Applicable fire safety documentation and renewal assistance.",
      "Scheduled maintenance coordination.",
    ],
    idealFor:
      "Hospitals, multispeciality hospitals, clinics, diagnostic centres, nursing homes, healthcare centres and medical facilities.",
  },
  {
    name: "Corporate Offices & IT Parks",
    slug: "corporate-offices-it-parks",
    description:
      "Reliable electrical infrastructure, safe working environments and properly maintained facilities.",
    services: [
      "Electrical inspection and maintenance.",
      "Fire extinguisher inspection and refilling.",
      "Pest control for offices and workspaces.",
      "Water tank cleaning.",
      "Applicable licence renewal assistance.",
      "Preventive maintenance scheduling.",
    ],
    idealFor:
      "Corporate offices, IT companies, technology parks, co-working spaces, business centres and commercial office buildings.",
  },
  {
    name: "Shopping Malls & Retail Stores",
    slug: "shopping-malls-retail-stores",
    description:
      "Consistent maintenance across customer areas, stores, common facilities and service spaces.",
    services: [
      "Fire safety equipment maintenance.",
      "Electrical inspection and maintenance.",
      "Pest control for retail and common areas.",
      "Water tank cleaning.",
      "Applicable licensing assistance.",
      "Planned maintenance coordination.",
    ],
    idealFor:
      "Shopping malls, retail chains, shopping centres, department stores and large retail establishments.",
  },
  {
    name: "Supermarkets & Showrooms",
    slug: "supermarkets-showrooms",
    description:
      "Reliable infrastructure to protect merchandise, support customer convenience and maintain daily operations.",
    services: [
      "Preventive pest management.",
      "Electrical maintenance and inspection.",
      "Fire extinguisher maintenance.",
      "Water tank cleaning.",
      "Applicable licence renewal assistance.",
      "Scheduled facility maintenance.",
    ],
    idealFor:
      "Supermarkets, grocery stores, automobile showrooms, electronics showrooms, furniture stores and branded retail outlets.",
  },
  {
    name: "Schools, Colleges & Universities",
    slug: "schools-colleges-universities",
    description:
      "Well-maintained buildings and essential safety infrastructure for students, staff and visitors.",
    services: [
      "Fire extinguisher inspection and refilling.",
      "Electrical audit and maintenance support.",
      "Pest control for classrooms and common areas.",
      "Water tank cleaning.",
      "Applicable licensing and documentation assistance.",
      "Preventive maintenance planning.",
    ],
    idealFor:
      "Schools, colleges, universities, coaching institutes, training centres and educational campuses.",
  },
  {
    name: "Banks & Financial Institutions",
    slug: "banks-financial-institutions",
    description:
      "Dependable infrastructure and well-maintained premises to support customer services and daily operations.",
    services: [
      "Fire safety equipment maintenance.",
      "Electrical inspection and maintenance.",
      "Pest control services.",
      "Water tank cleaning where applicable.",
      "Applicable licensing and renewal assistance.",
      "Scheduled maintenance coordination.",
    ],
    idealFor:
      "Banks, NBFCs, financial institutions, cooperative banks, credit societies and financial service offices.",
  },
  {
    name: "Cinemas & Entertainment Centres",
    slug: "cinemas-entertainment-centres",
    description:
      "Regular maintenance of safety equipment and supporting infrastructure for large visitor numbers.",
    services: [
      "Fire extinguisher inspection and refilling.",
      "Electrical maintenance and audit support.",
      "Pest control for auditoriums and food service areas.",
      "Water tank cleaning.",
      "Applicable licensing assistance.",
      "Preventive maintenance coordination.",
    ],
    idealFor:
      "Multiplexes, cinemas, gaming zones, amusement centres, entertainment complexes and recreational venues.",
  },
  {
    name: "Gyms, Clubs & Sports Facilities",
    slug: "gyms-clubs-sports-facilities",
    description:
      "Hygienic environments and dependable infrastructure to support members and visitors.",
    services: [
      "Pest control for fitness and common areas.",
      "Electrical inspection and maintenance.",
      "Fire extinguisher maintenance.",
      "Water tank cleaning.",
      "Applicable licence renewal assistance.",
      "Planned facility maintenance.",
    ],
    idealFor:
      "Gyms, fitness studios, health clubs, sports academies, swimming facilities and recreational clubs.",
  },
  {
    name: "Commercial Complexes & Business Parks",
    slug: "commercial-complexes-business-parks",
    description:
      "Coordinated maintenance for multiple businesses, offices and service establishments.",
    services: [
      "Common-area fire safety equipment maintenance.",
      "Electrical inspection and maintenance.",
      "Pest control for common and service areas.",
      "Water tank cleaning.",
      "Applicable licensing and renewal assistance.",
      "Integrated maintenance planning.",
    ],
    idealFor:
      "Commercial buildings, business parks, IT campuses, office complexes, mixed-use commercial developments and managed business properties.",
  },
  {
    name: "Sweet Shops & Bakeries",
    slug: "sweet-shops-bakeries",
    description:
      "Hygienic production, storage and customer areas to maintain food quality and daily operations.",
    services: [
      "Preventive pest control for food preparation and storage areas.",
      "Electrical inspection and maintenance.",
      "Fire extinguisher maintenance.",
      "Water tank cleaning.",
      "Applicable food business licensing and renewal assistance.",
      "Scheduled maintenance support.",
    ],
    idealFor:
      "Sweet shops, bakeries, confectionery outlets, dessert shops, mithai stores, chocolate shops and commercial food production units.",
  },
  {
    name: "Government & Institutional Buildings",
    slug: "government-institutional-buildings",
    description:
      "Planned maintenance to support public services, workplace safety and building operations.",
    services: [
      "Fire safety equipment inspection and maintenance.",
      "Electrical audit and maintenance support.",
      "Pest control services.",
      "Water tank cleaning.",
      "Applicable licence and documentation assistance.",
      "Preventive maintenance coordination.",
    ],
    idealFor:
      "Government offices, public institutions, administrative buildings, public service facilities and institutional properties.",
  },
];


const details = [
  {
    "label": "Restaurant and café",
    "intro": "Grease, food residues and peak-hour kitchen activity create recurring hygiene and fire safety concerns.",
    "areas": "Kitchen preparation counters, dry stores, dishwashing areas, dining rooms and waste holding zones",
    "challenges": [
      "Cockroach activity near drains",
      "Overloaded kitchen electrical circuits",
      "Obstructed extinguisher access"
    ],
    "checklist": [
      "Inspect pest entry points before opening",
      "Coordinate electrical checks outside meal service",
      "Review food licence renewal dates"
    ],
    "licensing": "FSSAI, health and eating house licence assistance where applicable",
    "faq": [
      {
        "question": "Can treatments be scheduled outside meal hours?",
        "answer": "Yes, timing and food protection precautions can be agreed before treatment."
      },
      {
        "question": "How is restaurant and café AMC pricing determined?",
        "answer": "Pricing depends on the size and condition of kitchen preparation counters, dry stores, dishwashing areas, dining rooms and waste holding zones, equipment quantities, visit frequency and agreed service scope. A site assessment is needed for a quotation."
      },
      {
        "question": "Are all services compulsory?",
        "answer": "No. Fire safety, electrical maintenance, pest control, water tank cleaning and documentation assistance can be selected according to site requirements."
      }
    ]
  },
  {
    "label": "Hotel and hospitality",
    "intro": "Guest occupancy, housekeeping schedules and round-the-clock operations require maintenance organised by floor and department.",
    "areas": "Guest rooms, linen stores, kitchens, reception areas and service corridors",
    "challenges": [
      "Bed bug reports in guest rooms",
      "Electrical faults in occupied rooms",
      "Water storage hygiene concerns"
    ],
    "checklist": [
      "Coordinate room access with housekeeping",
      "Track pest reports by room",
      "Schedule tank cleaning around occupancy"
    ],
    "licensing": "Applicable hospitality and food business documentation",
    "faq": [
      {
        "question": "Can maintenance be phased by floor?",
        "answer": "Yes, access and service windows can be planned with hotel management."
      },
      {
        "question": "How is hotel and hospitality AMC pricing determined?",
        "answer": "Pricing depends on the size and condition of guest rooms, linen stores, kitchens, reception areas and service corridors, equipment quantities, visit frequency and agreed service scope. A site assessment is needed for a quotation."
      },
      {
        "question": "Are all services compulsory?",
        "answer": "No. Fire safety, electrical maintenance, pest control, water tank cleaning and documentation assistance can be selected according to site requirements."
      }
    ]
  },
  {
    "label": "Banquet hall and event venue",
    "intro": "Changing event layouts and temporary electrical loads require checks before busy event periods.",
    "areas": "Event halls, catering kitchens, stage areas, storage rooms and public washrooms",
    "challenges": [
      "Blocked exits during setup",
      "Temporary lighting loads",
      "Food waste after events"
    ],
    "checklist": [
      "Review extinguisher access before events",
      "Arrange electrical inspections between bookings",
      "Inspect catering waste zones"
    ],
    "licensing": "Applicable venue, fire and food business documentation",
    "faq": [
      {
        "question": "Can visits be planned between weddings?",
        "answer": "Yes, the service calendar can be aligned with confirmed bookings."
      },
      {
        "question": "How is banquet hall and event venue AMC pricing determined?",
        "answer": "Pricing depends on the size and condition of event halls, catering kitchens, stage areas, storage rooms and public washrooms, equipment quantities, visit frequency and agreed service scope. A site assessment is needed for a quotation."
      },
      {
        "question": "Are all services compulsory?",
        "answer": "No. Fire safety, electrical maintenance, pest control, water tank cleaning and documentation assistance can be selected according to site requirements."
      }
    ]
  },
  {
    "label": "Hospital and clinic",
    "intro": "Patient care and infection prevention require careful coordination with facility and clinical teams.",
    "areas": "Reception, wards where authorised, administrative rooms, nonclinical stores and utility areas",
    "challenges": [
      "Pest activity near waste areas",
      "Electrical interruptions",
      "Water storage contamination concerns"
    ],
    "checklist": [
      "Agree restricted-area access with clinical teams",
      "Coordinate utility shutdowns",
      "Record treatment locations and precautions"
    ],
    "licensing": "Applicable fire safety documentation and renewals",
    "faq": [
      {
        "question": "Does the AMC cover medical equipment?",
        "answer": "No, biomedical equipment servicing is not included unless separately agreed with qualified providers."
      },
      {
        "question": "How is hospital and clinic AMC pricing determined?",
        "answer": "Pricing depends on the size and condition of reception, wards where authorised, administrative rooms, nonclinical stores and utility areas, equipment quantities, visit frequency and agreed service scope. A site assessment is needed for a quotation."
      },
      {
        "question": "Are all services compulsory?",
        "answer": "No. Fire safety, electrical maintenance, pest control, water tank cleaning and documentation assistance can be selected according to site requirements."
      }
    ]
  },
  {
    "label": "Corporate office and IT park",
    "intro": "High workstation density and shared facilities make electrical reliability and after-hours access important.",
    "areas": "Workstations, meeting rooms, pantries, common corridors and electrical utility rooms",
    "challenges": [
      "Overloaded sockets",
      "Rodents near cable routes",
      "Pantry pest activity"
    ],
    "checklist": [
      "Coordinate inspections with IT and facilities teams",
      "Review electrical observations",
      "Schedule pantry treatment after working hours"
    ],
    "licensing": "Applicable office and establishment documentation",
    "faq": [
      {
        "question": "Can office maintenance happen on weekends?",
        "answer": "Weekend or after-hours visits can be discussed subject to access and availability."
      },
      {
        "question": "How is corporate office and it park AMC pricing determined?",
        "answer": "Pricing depends on the size and condition of workstations, meeting rooms, pantries, common corridors and electrical utility rooms, equipment quantities, visit frequency and agreed service scope. A site assessment is needed for a quotation."
      },
      {
        "question": "Are all services compulsory?",
        "answer": "No. Fire safety, electrical maintenance, pest control, water tank cleaning and documentation assistance can be selected according to site requirements."
      }
    ]
  },
  {
    "label": "Shopping mall and retail",
    "intro": "High visitor footfall and multiple tenants require clear responsibility for common and leased areas.",
    "areas": "Retail units, food courts, common corridors, loading areas and utility rooms",
    "challenges": [
      "Pest movement between tenants",
      "Obstructed fire equipment",
      "Electrical faults in shared areas"
    ],
    "checklist": [
      "Map tenant and common-area responsibilities",
      "Plan visits outside trading hours",
      "Track recurring pest hotspots"
    ],
    "licensing": "Applicable retail, food and fire safety documentation",
    "faq": [
      {
        "question": "Can common areas and shops be covered together?",
        "answer": "Yes, provided tenant access and service responsibilities are agreed."
      },
      {
        "question": "How is shopping mall and retail AMC pricing determined?",
        "answer": "Pricing depends on the size and condition of retail units, food courts, common corridors, loading areas and utility rooms, equipment quantities, visit frequency and agreed service scope. A site assessment is needed for a quotation."
      },
      {
        "question": "Are all services compulsory?",
        "answer": "No. Fire safety, electrical maintenance, pest control, water tank cleaning and documentation assistance can be selected according to site requirements."
      }
    ]
  },
  {
    "label": "Supermarket and showroom",
    "intro": "Stock protection and uninterrupted trading require maintenance that respects merchandise and display layouts.",
    "areas": "Stockrooms, shelves, display floors, checkout areas and receiving docks",
    "challenges": [
      "Rodent damage to stock",
      "Electrical display loads",
      "Pest entry through deliveries"
    ],
    "checklist": [
      "Inspect receiving areas",
      "Protect merchandise before treatment",
      "Schedule checks around trading hours"
    ],
    "licensing": "Applicable shop and food retail documentation",
    "faq": [
      {
        "question": "Will pest treatment affect merchandise?",
        "answer": "Treatment methods and stock protection precautions must be agreed before work begins."
      },
      {
        "question": "How is supermarket and showroom AMC pricing determined?",
        "answer": "Pricing depends on the size and condition of stockrooms, shelves, display floors, checkout areas and receiving docks, equipment quantities, visit frequency and agreed service scope. A site assessment is needed for a quotation."
      },
      {
        "question": "Are all services compulsory?",
        "answer": "No. Fire safety, electrical maintenance, pest control, water tank cleaning and documentation assistance can be selected according to site requirements."
      }
    ]
  },
  {
    "label": "School and educational campus",
    "intro": "Student occupancy and academic timetables require maintenance planned around safe access and school activities.",
    "areas": "Classrooms, libraries, laboratories where authorised, canteens and administrative areas",
    "challenges": [
      "Damaged electrical fittings",
      "Pests in canteens",
      "Obstructed fire equipment"
    ],
    "checklist": [
      "Schedule treatments outside student occupancy",
      "Coordinate laboratory access",
      "Plan tank cleaning during suitable breaks"
    ],
    "licensing": "Applicable institutional and fire safety documentation",
    "faq": [
      {
        "question": "Can maintenance be done during holidays?",
        "answer": "Yes, holiday windows can be considered when planning the AMC."
      },
      {
        "question": "How is school and educational campus AMC pricing determined?",
        "answer": "Pricing depends on the size and condition of classrooms, libraries, laboratories where authorised, canteens and administrative areas, equipment quantities, visit frequency and agreed service scope. A site assessment is needed for a quotation."
      },
      {
        "question": "Are all services compulsory?",
        "answer": "No. Fire safety, electrical maintenance, pest control, water tank cleaning and documentation assistance can be selected according to site requirements."
      }
    ]
  },
  {
    "label": "Bank and financial institution",
    "intro": "Controlled access and customer service hours require coordinated maintenance without exposing restricted operations.",
    "areas": "Branch floors, customer waiting areas, staff rooms and authorised utility spaces",
    "challenges": [
      "Electrical interruptions",
      "Pests near records",
      "Restricted access to service areas"
    ],
    "checklist": [
      "Obtain branch access approvals",
      "Coordinate visits outside customer hours",
      "Document work without exposing confidential records"
    ],
    "licensing": "Applicable establishment and fire safety documentation",
    "faq": [
      {
        "question": "Can multiple bank branches be included?",
        "answer": "Yes, branch locations and access requirements can be assessed for a coordinated proposal."
      },
      {
        "question": "How is bank and financial institution AMC pricing determined?",
        "answer": "Pricing depends on the size and condition of branch floors, customer waiting areas, staff rooms and authorised utility spaces, equipment quantities, visit frequency and agreed service scope. A site assessment is needed for a quotation."
      },
      {
        "question": "Are all services compulsory?",
        "answer": "No. Fire safety, electrical maintenance, pest control, water tank cleaning and documentation assistance can be selected according to site requirements."
      }
    ]
  },
  {
    "label": "Cinema and entertainment venue",
    "intro": "Show schedules, crowded auditoriums and concession areas create distinct maintenance priorities.",
    "areas": "Auditoriums, concession counters, lobbies, gaming areas and utility rooms",
    "challenges": [
      "Food residue attracting pests",
      "Electrical loads",
      "Blocked fire equipment access"
    ],
    "checklist": [
      "Plan visits between shows",
      "Inspect concession storage",
      "Coordinate electrical checks with venue staff"
    ],
    "licensing": "Applicable venue and food business documentation",
    "faq": [
      {
        "question": "Can maintenance avoid screening hours?",
        "answer": "Yes, service windows can be agreed around the show schedule."
      },
      {
        "question": "How is cinema and entertainment venue AMC pricing determined?",
        "answer": "Pricing depends on the size and condition of auditoriums, concession counters, lobbies, gaming areas and utility rooms, equipment quantities, visit frequency and agreed service scope. A site assessment is needed for a quotation."
      },
      {
        "question": "Are all services compulsory?",
        "answer": "No. Fire safety, electrical maintenance, pest control, water tank cleaning and documentation assistance can be selected according to site requirements."
      }
    ]
  },
  {
    "label": "Gym and sports facility",
    "intro": "Frequent equipment use, moisture and shared changing facilities create recurring hygiene and electrical concerns.",
    "areas": "Workout floors, changing rooms, reception, stores and water storage areas",
    "challenges": [
      "Moisture near electrical fittings",
      "Pests in lockers",
      "Water hygiene concerns"
    ],
    "checklist": [
      "Coordinate visits during low occupancy",
      "Inspect accessible electrical fittings",
      "Review water tank cleaning dates"
    ],
    "licensing": "Applicable establishment and fire safety documentation",
    "faq": [
      {
        "question": "Does AMC include fitness machine repairs?",
        "answer": "Specialist fitness equipment repairs are outside the standard scope unless separately agreed."
      },
      {
        "question": "How is gym and sports facility AMC pricing determined?",
        "answer": "Pricing depends on the size and condition of workout floors, changing rooms, reception, stores and water storage areas, equipment quantities, visit frequency and agreed service scope. A site assessment is needed for a quotation."
      },
      {
        "question": "Are all services compulsory?",
        "answer": "No. Fire safety, electrical maintenance, pest control, water tank cleaning and documentation assistance can be selected according to site requirements."
      }
    ]
  },
  {
    "label": "Commercial complex and business park",
    "intro": "Multiple occupants and shared infrastructure require a coordinated schedule and clear service boundaries.",
    "areas": "Common corridors, shared utility rooms, office areas and service zones",
    "challenges": [
      "Unclear tenant responsibilities",
      "Recurring common-area pests",
      "Shared electrical maintenance gaps"
    ],
    "checklist": [
      "Maintain a common-area asset register",
      "Agree tenant access",
      "Track service completion by building"
    ],
    "licensing": "Applicable building and fire safety documentation",
    "faq": [
      {
        "question": "Can several buildings share an AMC?",
        "answer": "Yes, building-wise scope and service frequency can be defined in one proposal."
      },
      {
        "question": "How is commercial complex and business park AMC pricing determined?",
        "answer": "Pricing depends on the size and condition of common corridors, shared utility rooms, office areas and service zones, equipment quantities, visit frequency and agreed service scope. A site assessment is needed for a quotation."
      },
      {
        "question": "Are all services compulsory?",
        "answer": "No. Fire safety, electrical maintenance, pest control, water tank cleaning and documentation assistance can be selected according to site requirements."
      }
    ]
  },
  {
    "label": "Sweet shop and bakery",
    "intro": "Sugar, flour and food storage attract pests while ovens and production equipment increase electrical and fire safety priorities.",
    "areas": "Production rooms, ingredient stores, display counters, packing areas and waste zones",
    "challenges": [
      "Insects in ingredient stores",
      "Rodent entry",
      "Electrical loads near ovens"
    ],
    "checklist": [
      "Inspect dry ingredient storage",
      "Schedule treatment outside production",
      "Review extinguisher access and licence dates"
    ],
    "licensing": "Applicable FSSAI and food business licence assistance",
    "faq": [
      {
        "question": "Can treatment be done without contaminating food?",
        "answer": "Food must be protected or removed and suitable treatment precautions agreed before service."
      },
      {
        "question": "How is sweet shop and bakery AMC pricing determined?",
        "answer": "Pricing depends on the size and condition of production rooms, ingredient stores, display counters, packing areas and waste zones, equipment quantities, visit frequency and agreed service scope. A site assessment is needed for a quotation."
      },
      {
        "question": "Are all services compulsory?",
        "answer": "No. Fire safety, electrical maintenance, pest control, water tank cleaning and documentation assistance can be selected according to site requirements."
      }
    ]
  },
  {
    "label": "Government and institutional building",
    "intro": "Public access, administrative schedules and procurement requirements influence maintenance planning.",
    "areas": "Public counters, offices, record rooms, common corridors and authorised utility areas",
    "challenges": [
      "Pests near records",
      "Ageing electrical fittings",
      "Gaps in maintenance documentation"
    ],
    "checklist": [
      "Agree authorised access and reporting formats",
      "Plan inspections around public hours",
      "Maintain service records"
    ],
    "licensing": "Applicable institutional and fire safety documentation",
    "faq": [
      {
        "question": "Can the scope follow institutional procurement requirements?",
        "answer": "The proposed service scope and reporting can be discussed against the applicable procurement requirements."
      },
      {
        "question": "How is government and institutional building AMC pricing determined?",
        "answer": "Pricing depends on the size and condition of public counters, offices, record rooms, common corridors and authorised utility areas, equipment quantities, visit frequency and agreed service scope. A site assessment is needed for a quotation."
      },
      {
        "question": "Are all services compulsory?",
        "answer": "No. Fire safety, electrical maintenance, pest control, water tank cleaning and documentation assistance can be selected according to site requirements."
      }
    ]
  }
];
export const commercialSectors = commercialPropertyTypes.map((item, index) => ({...item, ...details[index]}));
export const commercialBase = "/sectors/commercial";
export const getCommercialSector = slug => commercialSectors.find(item => item.slug === slug);
