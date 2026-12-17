import Link from "next/link";
import { notFound } from "next/navigation";
import "./IndustrialCategory.scss";

const siteUrl = "https://amc.liaisonbank.com";
const companyName = "AMC Services Private Limited";
const industrialUrl = `${siteUrl}/sectors/industrial`;
const heroImage = `${siteUrl}/images/sectors/industrial-hero.jpg`;
const heroImageAlt = "Industrial factory maintenance and facility care";
const imageWidth = 1200;
const imageHeight = 630;

/* =========================================================
   INDUSTRIAL CATEGORY DATA — SEO-RICH
   ========================================================= */

const industrialCategories = [
  {
    name: "Manufacturing Plants & Factories",
    categorySlug: "manufacturing-plants-factories",
    shortName: "Manufacturing Plants",
    tagline: "Operational infrastructure, electrical systems and fire safety arrangements need planned attention.",
    h1: "Industrial AMC Services for Manufacturing Plants & Factories",
    intro:
      "Manufacturing plants and factories run on shared electrical infrastructure, fire safety equipment, water storage and production support systems that must stay reliable across shifts. Unplanned downtime or missing fire safety maintenance affects output, safety and compliance. A structured industrial AMC consolidates fire safety maintenance, electrical inspection, pest control, water tank cleaning and licensing support into one planned maintenance calendar built around plant operations.",
    idealFor:
      "Manufacturing plants, production factories, assembly units and registered industrial manufacturing establishments.",
    services: [
      "Fire extinguisher inspection and refilling coordination",
      "Electrical maintenance and audit support",
      "Industrial pest control",
      "Water tank cleaning and maintenance",
      "Relevant facility licensing and renewal assistance",
    ],
    challenges: [
      {
        title: "Irregular fire extinguisher maintenance",
        text: "Production areas with hot work, solvents and machinery need scheduled extinguisher inspections and refilling.",
      },
      {
        title: "Electrical maintenance load",
        text: "Distribution boards, machine power lines and lighting across the plant require periodic electrical audits.",
      },
      {
        title: "Storage-area pest activity",
        text: "Raw material stores and finished goods areas create pest risks that need preventive management.",
      },
      {
        title: "Water tank hygiene",
        text: "Process-support and utility water tanks need documented cleaning cycles to stay compliant.",
      },
    ],
    benefits: [
      "Planned maintenance calendar across production areas",
      "Fire safety equipment kept inspection-ready",
      "Electrical audits reduce unplanned production downtime",
      "Scheduled pest control for storage areas",
      "Licensing and renewal coordination included",
    ],
    seoTitle:
      "Manufacturing Plant & Factory AMC Services in Mumbai | AMC Services Private Limited",
    seoDescription:
      "Industrial AMC services for manufacturing plants and factories in Mumbai and Navi Mumbai. Fire safety maintenance, electrical audits, industrial pest control, water tank cleaning and licensing support on a planned schedule.",
    keywords: [
      "Manufacturing plant AMC Mumbai",
      "Factory maintenance AMC",
      "Industrial fire safety AMC",
      "Factory electrical maintenance",
      "Industrial pest control Mumbai",
      "Factory water tank cleaning",
    ],
  },
  {
    name: "Textile & Garment Industries",
    categorySlug: "textile-garment-industries",
    shortName: "Textile & Garment",
    tagline: "Textile mills, garment factories and fabric processing facilities need consistent facility maintenance.",
    h1: "Industrial AMC Services for Textile & Garment Industries",
    intro:
      "Textile mills, garment factories and fabric processing units combine heavy machinery, dust-prone production areas, fabric storage and continuous electrical load. Fire safety and electrical maintenance are especially important here. A planned industrial AMC brings fire safety maintenance, electrical inspection, production-area pest control, water tank cleaning and licensing support into one coordinated plan.",
    idealFor:
      "Textile mills, spinning units, garment factories, fabric processing and apparel manufacturing facilities.",
    services: [
      "Fire safety maintenance",
      "Electrical inspection and maintenance support",
      "Pest control for production and storage areas",
      "Water tank cleaning",
      "Relevant licensing and renewal assistance",
    ],
    challenges: [
      {
        title: "High fire-load production areas",
        text: "Lint, fabric stock and dust make scheduled extinguisher and fire safety checks especially important.",
      },
      {
        title: "Continuous electrical load",
        text: "Looms, sewing lines and processing machines draw continuous load and need regular electrical audits.",
      },
      {
        title: "Fabric storage pest risk",
        text: "Fabric and garment storage areas are vulnerable to pests and need preventive pest management.",
      },
      {
        title: "Water tank hygiene",
        text: "Utility and process-support water tanks require documented cleaning cycles.",
      },
    ],
    benefits: [
      "Fire safety maintained in high-fire-load areas",
      "Electrical audits support machinery reliability",
      "Preventive pest control for fabric storage",
      "Documented water tank cleaning cycles",
      "Licensing and renewal assistance included",
    ],
    seoTitle:
      "Textile & Garment Industry AMC Services in Mumbai | AMC Services Private Limited",
    seoDescription:
      "Industrial AMC services for textile mills and garment factories in Mumbai and Navi Mumbai. Fire safety maintenance, electrical inspection, production-area pest control, water tank cleaning and licensing support.",
    keywords: [
      "Textile industry AMC Mumbai",
      "Garment factory maintenance",
      "Textile fire safety AMC",
      "Garment factory pest control",
      "Textile electrical maintenance",
      "Fabric storage pest management",
    ],
  },
  {
    name: "Pharmaceutical Industries",
    categorySlug: "pharmaceutical-industries",
    shortName: "Pharmaceutical",
    tagline: "Well-maintained infrastructure and controlled working environments support facility hygiene and reliability.",
    h1: "Industrial AMC Services for Pharmaceutical Industries",
    intro:
      "Pharmaceutical manufacturing facilities operate under strict hygiene, safety and documentation expectations. Facility maintenance here is not just about uptime — it is about maintaining controlled environments, fire safety readiness and reliable electrical infrastructure. A structured AMC consolidates facility-focused pest control, electrical maintenance, fire safety equipment maintenance, water tank cleaning and applicable documentation support.",
    idealFor:
      "Pharmaceutical manufacturing plants, formulation units, API facilities and licensed pharma production establishments.",
    services: [
      "Facility-focused pest control",
      "Electrical maintenance and audit support",
      "Fire safety equipment maintenance",
      "Water tank cleaning",
      "Relevant facility documentation and renewal assistance",
    ],
    challenges: [
      {
        title: "Controlled-environment pest control",
        text: "Pest management in pharma facilities requires careful, facility-focused treatment planning.",
      },
      {
        title: "Electrical reliability",
        text: "Process equipment, HVAC and utilities need periodic electrical inspection and audit support.",
      },
      {
        title: "Fire safety documentation",
        text: "Extinguishers and fire equipment must remain inspection-ready with documented records.",
      },
      {
        title: "Water system hygiene",
        text: "Utility and storage tanks require documented cleaning to remain compliant with facility expectations.",
      },
    ],
    benefits: [
      "Facility-focused pest management",
      "Electrical audit support for critical utilities",
      "Fire safety equipment kept inspection-ready",
      "Documented water tank cleaning",
      "Documentation and renewal assistance included",
    ],
    seoTitle:
      "Pharmaceutical Industry AMC Services in Mumbai | AMC Services Private Limited",
    seoDescription:
      "Industrial AMC services for pharmaceutical manufacturing facilities in Mumbai and Navi Mumbai. Facility-focused pest control, electrical audits, fire safety maintenance, water tank cleaning and documentation support.",
    keywords: [
      "Pharmaceutical AMC Mumbai",
      "Pharma facility maintenance",
      "Pharma pest control AMC",
      "Pharma fire safety maintenance",
      "Pharma electrical audit",
      "Pharmaceutical water tank cleaning",
    ],
  },
  {
    name: "Chemical & Petrochemical Industries",
    categorySlug: "chemical-petrochemical-industries",
    shortName: "Chemical & Petrochemical",
    tagline: "These facilities need particular attention to fire prevention, electrical infrastructure and general facility maintenance.",
    h1: "Industrial AMC Services for Chemical & Petrochemical Industries",
    intro:
      "Chemical and petrochemical facilities operate with fire, electrical and process-hazard considerations that make planned maintenance especially important. A structured AMC supports fire extinguisher inspection, electrical audit and maintenance, eligible pest management, water tank cleaning and licensing assistance, while specialised hazardous-area process work is arranged separately through qualified technical providers.",
    idealFor:
      "Chemical processing plants, petrochemical units and licensed industrial chemical facilities.",
    services: [
      "Fire extinguisher inspection and refilling coordination",
      "Electrical audit and maintenance support",
      "Pest management for eligible facility areas",
      "Water tank cleaning",
      "Relevant licensing and documentation assistance",
    ],
    note:
      "Specialised hazardous-area inspections and process-safety services should be arranged separately with appropriately qualified professionals.",
    challenges: [
      {
        title: "Fire prevention readiness",
        text: "Chemical storage and handling areas require scheduled extinguisher inspections and refilling coordination.",
      },
      {
        title: "Electrical infrastructure risk",
        text: "Electrical audits help identify issues in plant distribution and equipment connections.",
      },
      {
        title: "Facility-area pest control",
        text: "Non-process facility areas still benefit from preventive pest management.",
      },
      {
        title: "Water tank hygiene",
        text: "Utility water tanks require documented cleaning cycles as part of facility maintenance.",
      },
    ],
    benefits: [
      "Fire safety coordination in hazardous facilities",
      "Electrical audit support for plant infrastructure",
      "Eligible facility-area pest management",
      "Documented water tank cleaning",
      "Licensing assistance within agreed scope",
    ],
    seoTitle:
      "Chemical & Petrochemical Industry AMC Services in Mumbai | AMC Services Private Limited",
    seoDescription:
      "Industrial AMC services for chemical and petrochemical facilities in Mumbai and Navi Mumbai. Fire extinguisher inspection, electrical audits, eligible pest management, water tank cleaning and licensing support.",
    keywords: [
      "Chemical plant AMC Mumbai",
      "Petrochemical facility maintenance",
      "Chemical fire safety AMC",
      "Chemical electrical audit",
      "Petrochemical pest control",
      "Chemical water tank cleaning",
    ],
  },
  {
    name: "Food Processing Industries",
    categorySlug: "food-processing-industries",
    shortName: "Food Processing",
    tagline: "Hygienic premises, effective pest management and dependable infrastructure support clean production environments.",
    h1: "Industrial AMC Services for Food Processing Industries",
    intro:
      "Food processing facilities must maintain hygienic production environments, pest-free storage and dependable utility infrastructure. A scheduled AMC covers industrial pest control, water tank cleaning, fire safety equipment maintenance and electrical audit support — keeping the facility audit-ready throughout the year.",
    idealFor:
      "Food processing units, packaged-food facilities, dairy processing, bakery production and licensed food manufacturing plants.",
    services: [
      "Industrial pest control",
      "Water tank cleaning",
      "Fire safety equipment maintenance",
      "Electrical maintenance and audit support",
      "Relevant licensing and renewal assistance",
    ],
    challenges: [
      {
        title: "Pest control in food areas",
        text: "Production lines, storage and packaging areas need scheduled pest management.",
      },
      {
        title: "Water hygiene",
        text: "Process and utility water tanks require documented cleaning for hygiene and compliance.",
      },
      {
        title: "Fire safety in food facilities",
        text: "Extinguishers must be inspected and refilled to stay usable in production areas.",
      },
      {
        title: "Electrical reliability",
        text: "Cold rooms, equipment and process lines need periodic electrical audit support.",
      },
    ],
    benefits: [
      "Pest-free production and storage environments",
      "Documented water tank cleaning",
      "Fire safety kept inspection-ready",
      "Electrical audit support for utilities",
      "Licensing and renewal assistance included",
    ],
    seoTitle:
      "Food Processing Industry AMC Services in Mumbai | AMC Services Private Limited",
    seoDescription:
      "Industrial AMC services for food processing facilities in Mumbai and Navi Mumbai. Industrial pest control, water tank cleaning, fire safety maintenance, electrical audits and licensing support for food manufacturing units.",
    keywords: [
      "Food processing AMC Mumbai",
      "Food factory pest control",
      "Food industry fire safety",
      "Food plant water tank cleaning",
      "Food processing electrical audit",
      "Food facility maintenance",
    ],
  },
  {
    name: "Engineering & Fabrication Units",
    categorySlug: "engineering-fabrication-units",
    shortName: "Engineering & Fabrication",
    tagline: "Machinery, electrical equipment and specialised production infrastructure need regular facility maintenance.",
    h1: "Industrial AMC Services for Engineering & Fabrication Units",
    intro:
      "Engineering and fabrication units combine heavy machinery, welding operations, metal stock storage and electrical load — all requiring planned facility maintenance. An industrial AMC covers electrical inspection, fire safety equipment maintenance, eligible-area pest control, water tank cleaning and facility documentation support.",
    idealFor:
      "Engineering workshops, fabrication units, machining shops and metal fabrication facilities.",
    services: [
      "Electrical inspection and maintenance",
      "Fire safety equipment maintenance",
      "Pest control for office and storage areas",
      "Water tank cleaning",
      "Relevant facility documentation support",
    ],
    challenges: [
      {
        title: "Electrical inspection needs",
        text: "Machines, welding equipment and power distribution need periodic electrical inspection.",
      },
      {
        title: "Fire risk in fabrication areas",
        text: "Welding and cutting create fire risk that requires maintained extinguishers and fire safety equipment.",
      },
      {
        title: "Storage-area pest control",
        text: "Stores, offices and non-process areas need preventive pest management.",
      },
      {
        title: "Water tank hygiene",
        text: "Utility tanks require documented cleaning cycles as part of facility maintenance.",
      },
    ],
    benefits: [
      "Electrical inspection for machinery infrastructure",
      "Fire safety equipment kept ready",
      "Eligible-area pest control",
      "Documented water tank cleaning",
      "Facility documentation support included",
    ],
    seoTitle:
      "Engineering & Fabrication Unit AMC Services in Mumbai | AMC Services Private Limited",
    seoDescription:
      "Industrial AMC services for engineering and fabrication units in Mumbai and Navi Mumbai. Electrical inspections, fire safety equipment maintenance, pest control, water tank cleaning and facility documentation support.",
    keywords: [
      "Engineering unit AMC Mumbai",
      "Fabrication unit maintenance",
      "Fabrication fire safety AMC",
      "Engineering electrical inspection",
      "Fabrication pest control",
      "Workshop AMC services",
    ],
  },
  {
    name: "Automobile & Automotive Industries",
    categorySlug: "automobile-automotive-industries",
    shortName: "Automobile & Automotive",
    tagline: "Automotive manufacturing, component production and workshops need consistent maintenance across work areas.",
    h1: "Industrial AMC Services for Automobile & Automotive Industries",
    intro:
      "Automobile manufacturing plants, component production units and automotive workshops combine machinery, paint shops, storage and continuous electrical load. A planned industrial AMC consolidates fire safety maintenance, electrical audits, pest control, water tank cleaning and licensing support to keep automotive facilities consistently maintained.",
    idealFor:
      "Automobile manufacturing plants, component suppliers, assembly units and automotive workshops.",
    services: [
      "Fire safety maintenance",
      "Electrical audit and maintenance support",
      "Pest control",
      "Water tank cleaning",
      "Relevant licensing and renewal assistance",
    ],
    challenges: [
      {
        title: "Fire safety in production areas",
        text: "Paint shops, fuel-handling areas and assembly lines require scheduled fire extinguisher maintenance.",
      },
      {
        title: "Electrical infrastructure load",
        text: "Machinery, paint booths and lighting systems need periodic electrical audits.",
      },
      {
        title: "Storage-area pest activity",
        text: "Spare parts and component storage areas need preventive pest management.",
      },
      {
        title: "Water tank hygiene",
        text: "Utility water storage requires documented cleaning cycles.",
      },
    ],
    benefits: [
      "Fire safety maintained across production areas",
      "Electrical audits support machinery reliability",
      "Pest control for storage and offices",
      "Documented water tank cleaning",
      "Licensing and renewal assistance included",
    ],
    seoTitle:
      "Automobile & Automotive Industry AMC Services in Mumbai | AMC Services Private Limited",
    seoDescription:
      "Industrial AMC services for automobile manufacturing and automotive facilities in Mumbai and Navi Mumbai. Fire safety maintenance, electrical audits, pest control, water tank cleaning and licensing support.",
    keywords: [
      "Automobile plant AMC Mumbai",
      "Automotive factory maintenance",
      "Auto industry fire safety",
      "Automotive electrical audit",
      "Auto plant pest control",
      "Automotive facility AMC",
    ],
  },
  {
    name: "Warehouses & Logistics Centres",
    categorySlug: "warehouses-logistics-centres",
    shortName: "Warehouses & Logistics",
    tagline: "Planned maintenance helps maintain clean, organised and safer storage and distribution environments.",
    h1: "Industrial AMC Services for Warehouses & Logistics Centres",
    intro:
      "Warehouses and logistics centres store high volumes of goods across large areas. Pest control, fire safety equipment and electrical infrastructure in these facilities must stay reliable. A planned AMC brings pest control for storage and warehouse areas, fire extinguisher maintenance, electrical maintenance support, water tank cleaning and licensing assistance into one coordinated plan.",
    idealFor:
      "Warehouses, distribution centres, logistics hubs and third-party storage facilities.",
    services: [
      "Pest control for storage and warehouse areas",
      "Fire extinguisher maintenance",
      "Electrical maintenance support",
      "Water tank cleaning",
      "Relevant facility licensing assistance",
    ],
    challenges: [
      {
        title: "Storage-area pest activity",
        text: "Large storage volumes create pest risk requiring preventive pest management.",
      },
      {
        title: "Fire safety readiness",
        text: "High-bay storage and racking create fire risk; extinguishers must be serviced and accessible.",
      },
      {
        title: "Electrical load",
        text: "Material handling systems, lighting and storage equipment need periodic electrical inspection.",
      },
      {
        title: "Water tank hygiene",
        text: "Utility water tanks require documented cleaning cycles.",
      },
    ],
    benefits: [
      "Pest-free storage environments",
      "Fire safety maintained across warehouse areas",
      "Electrical maintenance for handling systems",
      "Documented water tank cleaning",
      "Licensing assistance included",
    ],
    seoTitle:
      "Warehouse & Logistics Centre AMC Services in Mumbai | AMC Services Private Limited",
    seoDescription:
      "Industrial AMC services for warehouses and logistics centres in Mumbai and Navi Mumbai. Pest control, fire extinguisher maintenance, electrical maintenance, water tank cleaning and licensing support.",
    keywords: [
      "Warehouse AMC Mumbai",
      "Logistics centre maintenance",
      "Warehouse pest control",
      "Warehouse fire safety AMC",
      "Logistics electrical maintenance",
      "Warehouse water tank cleaning",
    ],
  },
  {
    name: "Cold Storage Facilities",
    categorySlug: "cold-storage-facilities",
    shortName: "Cold Storage",
    tagline: "Reliable infrastructure and regular attention to hygiene, electrical systems and fire safety support storage operations.",
    h1: "Industrial AMC Services for Cold Storage Facilities",
    intro:
      "Cold storage facilities depend on continuous electrical reliability, fire safety readiness and hygienic storage conditions. A planned AMC covers electrical maintenance and audit support, fire safety equipment maintenance, pest control for eligible facility areas, water tank cleaning and documentation assistance.",
    idealFor:
      "Cold storage warehouses, refrigerated storage facilities and temperature-controlled storage units.",
    services: [
      "Electrical maintenance and audit support",
      "Fire safety equipment maintenance",
      "Pest control for suitable facility areas",
      "Water tank cleaning",
      "Relevant documentation and renewal assistance",
    ],
    challenges: [
      {
        title: "Electrical reliability",
        text: "Refrigeration systems and controls need periodic electrical inspection and audit support.",
      },
      {
        title: "Fire safety in enclosed spaces",
        text: "Enclosed storage areas require maintained fire extinguishers and safety equipment.",
      },
      {
        title: "Eligible-area pest management",
        text: "Non-refrigerated areas benefit from preventive pest management.",
      },
      {
        title: "Water tank hygiene",
        text: "Utility water tanks require documented cleaning cycles.",
      },
    ],
    benefits: [
      "Electrical audit support for refrigeration systems",
      "Fire safety equipment maintained",
      "Preventive pest control for eligible areas",
      "Documented water tank cleaning",
      "Documentation and renewal assistance included",
    ],
    seoTitle:
      "Cold Storage Facility AMC Services in Mumbai | AMC Services Private Limited",
    seoDescription:
      "Industrial AMC services for cold storage facilities in Mumbai and Navi Mumbai. Electrical maintenance, fire safety equipment maintenance, pest control, water tank cleaning and documentation support.",
    keywords: [
      "Cold storage AMC Mumbai",
      "Cold storage electrical maintenance",
      "Cold storage fire safety",
      "Cold storage pest control",
      "Cold storage water tank cleaning",
      "Refrigerated storage AMC",
    ],
  },
  {
    name: "Packaging & Printing Industries",
    categorySlug: "packaging-printing-industries",
    shortName: "Packaging & Printing",
    tagline: "Machinery, electrical equipment and material storage areas benefit from preventive facility maintenance.",
    h1: "Industrial AMC Services for Packaging & Printing Industries",
    intro:
      "Packaging and printing facilities combine high-speed machinery, solvent-based inks, paper stock and continuous electrical load. Fire safety and electrical maintenance are especially important here. A planned industrial AMC consolidates fire safety equipment maintenance, electrical inspection, pest control, water tank cleaning and licensing support.",
    idealFor:
      "Packaging manufacturing units, printing presses and label production facilities.",
    services: [
      "Fire safety equipment maintenance",
      "Electrical maintenance and audit support",
      "Pest control",
      "Water tank cleaning",
      "Relevant licensing and renewal assistance",
    ],
    challenges: [
      {
        title: "Fire risk from paper and inks",
        text: "Paper stock, solvents and inks make scheduled extinguisher and fire safety checks critical.",
      },
      {
        title: "Electrical load on machinery",
        text: "Presses and packaging machines need periodic electrical inspection.",
      },
      {
        title: "Storage-area pest activity",
        text: "Paper and material stores need preventive pest management.",
      },
      {
        title: "Water tank hygiene",
        text: "Utility tanks require documented cleaning cycles.",
      },
    ],
    benefits: [
      "Fire safety maintained in high-fire-load areas",
      "Electrical audits support machinery reliability",
      "Pest control for material storage",
      "Documented water tank cleaning",
      "Licensing and renewal assistance included",
    ],
    seoTitle:
      "Packaging & Printing Industry AMC Services in Mumbai | AMC Services Private Limited",
    seoDescription:
      "Industrial AMC services for packaging and printing facilities in Mumbai and Navi Mumbai. Fire safety maintenance, electrical audits, pest control, water tank cleaning and licensing support.",
    keywords: [
      "Printing press AMC Mumbai",
      "Packaging unit maintenance",
      "Printing fire safety AMC",
      "Packaging electrical maintenance",
      "Printing pest control",
      "Packaging facility AMC",
    ],
  },
  {
    name: "Plastic & Rubber Industries",
    categorySlug: "plastic-rubber-industries",
    shortName: "Plastic & Rubber",
    tagline: "Regular maintenance supports safer facility operations across machinery, raw material storage and production areas.",
    h1: "Industrial AMC Services for Plastic & Rubber Industries",
    intro:
      "Plastic and rubber manufacturing facilities combine high-temperature processing, raw material and finished goods storage, continuous electrical load and fire-safety considerations. A planned AMC covers fire extinguisher inspection and refilling coordination, electrical maintenance, eligible-area pest control, water tank cleaning and licensing assistance.",
    idealFor:
      "Plastic manufacturing units, rubber processing facilities and moulding plants.",
    services: [
      "Fire extinguisher inspection and refilling coordination",
      "Electrical maintenance and audit support",
      "Pest control for eligible areas",
      "Water tank cleaning",
      "Relevant licensing and documentation assistance",
    ],
    challenges: [
      {
        title: "Fire safety in processing areas",
        text: "High-temperature moulding and processing need scheduled extinguisher inspections.",
      },
      {
        title: "Electrical infrastructure load",
        text: "Moulding machines and extruders require periodic electrical audits.",
      },
      {
        title: "Eligible-area pest control",
        text: "Non-process facility areas benefit from preventive pest management.",
      },
      {
        title: "Water tank hygiene",
        text: "Utility tanks require documented cleaning cycles.",
      },
    ],
    benefits: [
      "Fire safety coordinated across processing areas",
      "Electrical audit support for machinery",
      "Eligible-area pest management",
      "Documented water tank cleaning",
      "Licensing and documentation assistance included",
    ],
    seoTitle:
      "Plastic & Rubber Industry AMC Services in Mumbai | AMC Services Private Limited",
    seoDescription:
      "Industrial AMC services for plastic and rubber manufacturing units in Mumbai and Navi Mumbai. Fire extinguisher inspection, electrical audits, pest control, water tank cleaning and licensing support.",
    keywords: [
      "Plastic industry AMC Mumbai",
      "Rubber industry maintenance",
      "Plastic fire safety AMC",
      "Rubber electrical audit",
      "Plastic facility pest control",
      "Moulding plant AMC",
    ],
  },
  {
    name: "Steel & Metal Industries",
    categorySlug: "steel-metal-industries",
    shortName: "Steel & Metal",
    tagline: "Large industrial facilities need maintenance support for production areas, electrical infrastructure and fire safety equipment.",
    h1: "Industrial AMC Services for Steel & Metal Industries",
    intro:
      "Steel and metal facilities operate heavy machinery, high electrical load and large production areas that demand planned facility maintenance. A structured AMC covers fire safety equipment maintenance, electrical inspection, pest control for offices and storage, water tank cleaning and documentation support.",
    idealFor:
      "Steel manufacturing plants, metal processing units, foundries and large metal fabrication facilities.",
    services: [
      "Fire safety equipment maintenance",
      "Electrical inspection and maintenance",
      "Pest control for office and storage areas",
      "Water tank cleaning",
      "Relevant facility documentation support",
    ],
    challenges: [
      {
        title: "Fire safety across large areas",
        text: "Extinguishers and fire equipment must be accessible and serviced across the facility.",
      },
      {
        title: "Electrical load on heavy machinery",
        text: "Heavy machinery and distribution boards need periodic electrical inspection.",
      },
      {
        title: "Office and storage pest control",
        text: "Non-production areas benefit from preventive pest management.",
      },
      {
        title: "Water tank hygiene",
        text: "Utility water storage requires documented cleaning cycles.",
      },
    ],
    benefits: [
      "Fire safety equipment maintained across the plant",
      "Electrical inspection support for heavy machinery",
      "Pest control for office and storage",
      "Documented water tank cleaning",
      "Facility documentation support included",
    ],
    seoTitle:
      "Steel & Metal Industry AMC Services in Mumbai | AMC Services Private Limited",
    seoDescription:
      "Industrial AMC services for steel and metal industries in Mumbai and Navi Mumbai. Fire safety maintenance, electrical inspection, pest control, water tank cleaning and facility documentation support.",
    keywords: [
      "Steel plant AMC Mumbai",
      "Metal industry maintenance",
      "Steel fire safety AMC",
      "Metal electrical inspection",
      "Foundry facility AMC",
      "Metal plant pest control",
    ],
  },
  {
    name: "Paint & Colour Coating Units",
    categorySlug: "paint-colour-coating-units",
    shortName: "Paint & Coating",
    tagline: "Facility maintenance, electrical infrastructure, fire safety and housekeeping-related requirements need attention.",
    h1: "Industrial AMC Services for Paint & Colour Coating Units",
    intro:
      "Paint and coating units operate with flammable materials, solvent storage and continuous processing. A structured AMC covers fire safety equipment maintenance, electrical audit and maintenance, eligible-area pest control, water tank cleaning and licensing assistance — while specialised chemical handling, ventilation and hazardous-process assessments are arranged with qualified technical providers.",
    idealFor:
      "Paint manufacturing units, coating application facilities and colour production plants.",
    services: [
      "Fire safety equipment maintenance",
      "Electrical audit and maintenance support",
      "Pest control for suitable facility areas",
      "Water tank cleaning",
      "Relevant licensing and renewal assistance",
    ],
    note:
      "Specialised chemical handling, ventilation and hazardous-process assessments require qualified technical providers.",
    challenges: [
      {
        title: "Fire safety in flammable areas",
        text: "Solvent and paint storage needs scheduled fire extinguisher inspections and equipment maintenance.",
      },
      {
        title: "Electrical infrastructure risk",
        text: "Processing equipment and lighting require periodic electrical audits.",
      },
      {
        title: "Facility-area pest control",
        text: "Non-process facility areas benefit from preventive pest management.",
      },
      {
        title: "Water tank hygiene",
        text: "Utility tanks require documented cleaning cycles.",
      },
    ],
    benefits: [
      "Fire safety coordination in flammable environments",
      "Electrical audit support for processing equipment",
      "Eligible-area pest management",
      "Documented water tank cleaning",
      "Licensing assistance included",
    ],
    seoTitle:
      "Paint & Colour Coating Unit AMC Services in Mumbai | AMC Services Private Limited",
    seoDescription:
      "Industrial AMC services for paint and colour coating units in Mumbai and Navi Mumbai. Fire safety equipment maintenance, electrical audits, eligible pest management, water tank cleaning and licensing support.",
    keywords: [
      "Paint unit AMC Mumbai",
      "Coating facility maintenance",
      "Paint industry fire safety",
      "Paint electrical audit",
      "Coating unit pest control",
      "Paint water tank cleaning",
    ],
  },
  {
    name: "Power Plants & Utility Facilities",
    categorySlug: "power-plants-utility-facilities",
    shortName: "Power Plants & Utilities",
    tagline: "Facility-level maintenance can help address selected electrical, fire safety and general maintenance requirements.",
    h1: "Industrial AMC Services for Power Plants & Utility Facilities",
    intro:
      "Power plants and utility facilities require facility-level maintenance alongside specialised operations. Our AMC supports fire safety equipment maintenance, electrical inspection and audit support, eligible-area pest control, water tank cleaning and documentation assistance — while specialised generation equipment, high-voltage systems and plant operations require authorised technical specialists.",
    idealFor:
      "Power plants, utility facilities, captive power units and supporting utility installations.",
    services: [
      "Fire safety equipment maintenance",
      "Electrical inspection and audit support",
      "Pest control for eligible areas",
      "Water tank cleaning",
      "Relevant documentation and renewal assistance",
    ],
    note:
      "Specialised generation equipment, high-voltage systems and plant operations require authorised technical specialists.",
    challenges: [
      {
        title: "Facility-level fire safety",
        text: "Fire extinguishers and support equipment need scheduled maintenance within agreed scope.",
      },
      {
        title: "Electrical inspection support",
        text: "Facility-level electrical inspection is supported; high-voltage work stays with specialists.",
      },
      {
        title: "Eligible-area pest control",
        text: "Administrative and non-operational areas benefit from preventive pest management.",
      },
      {
        title: "Water tank hygiene",
        text: "Utility water tanks require documented cleaning cycles.",
      },
    ],
    benefits: [
      "Facility-level fire safety maintenance",
      "Electrical inspection support within scope",
      "Preventive pest control for eligible areas",
      "Documented water tank cleaning",
      "Documentation and renewal assistance included",
    ],
    seoTitle:
      "Power Plant & Utility Facility AMC Services in Mumbai | AMC Services Private Limited",
    seoDescription:
      "Facility-level industrial AMC services for power plants and utility facilities in Mumbai and Navi Mumbai. Fire safety maintenance, electrical inspection, eligible pest control, water tank cleaning and documentation support.",
    keywords: [
      "Power plant AMC Mumbai",
      "Utility facility maintenance",
      "Power plant fire safety",
      "Power plant electrical inspection",
      "Utility pest control",
      "Power plant water tank cleaning",
    ],
  },
  {
    name: "Industrial Parks & MIDC Units",
    categorySlug: "industrial-parks-midc-units",
    shortName: "Industrial Parks & MIDC",
    tagline: "Industrial parks and MIDC units accommodate diverse businesses with varied facility maintenance needs.",
    h1: "Industrial AMC Services for Industrial Parks & MIDC Units",
    intro:
      "Industrial parks and MIDC units host many businesses with different facility types and maintenance requirements. A coordinated AMC supports fire safety maintenance, electrical audit and maintenance, industrial pest control, water tank cleaning and licensing coordination across the park or unit portfolio.",
    idealFor:
      "Industrial parks, MIDC units, business parks and multi-tenant industrial estates.",
    services: [
      "Fire safety maintenance",
      "Electrical audit and maintenance",
      "Industrial pest control",
      "Water tank cleaning",
      "Relevant licensing and renewal coordination",
    ],
    challenges: [
      {
        title: "Multi-tenant coordination",
        text: "Different tenants in the park require coordinated maintenance scheduling.",
      },
      {
        title: "Electrical infrastructure",
        text: "Shared and tenant electrical systems need coordinated audit and maintenance support.",
      },
      {
        title: "Common-area pest control",
        text: "Common areas and shared facilities need preventive pest management.",
      },
      {
        title: "Water tank hygiene",
        text: "Shared water tanks require documented cleaning cycles.",
      },
    ],
    benefits: [
      "Coordinated maintenance across the park",
      "Fire safety support for park and tenants",
      "Electrical audit and maintenance coordination",
      "Documented water tank cleaning",
      "Licensing and renewal coordination included",
    ],
    seoTitle:
      "Industrial Park & MIDC Unit AMC Services in Mumbai | AMC Services Private Limited",
    seoDescription:
      "Industrial AMC services for industrial parks and MIDC units in Mumbai and Navi Mumbai. Coordinated fire safety maintenance, electrical audits, industrial pest control, water tank cleaning and licensing support.",
    keywords: [
      "Industrial park AMC Mumbai",
      "MIDC unit maintenance",
      "Industrial estate AMC",
      "Park fire safety maintenance",
      "MIDC pest control",
      "Industrial park water tank cleaning",
    ],
  },
  {
    name: "Workshops & Production Facilities",
    categorySlug: "workshops-production-facilities",
    shortName: "Workshops & Production",
    tagline: "Regular attention to machinery surroundings, electrical infrastructure, fire safety and hygiene supports workplace conditions.",
    h1: "Industrial AMC Services for Workshops & Production Facilities",
    intro:
      "Workshops and smaller production facilities still need planned maintenance for electrical infrastructure, fire safety and hygiene. A scheduled AMC covers fire extinguisher maintenance, electrical inspection and maintenance, pest control, water tank cleaning and facility documentation support.",
    idealFor:
      "Workshops, job-work production facilities and small-scale industrial establishments.",
    services: [
      "Fire extinguisher maintenance",
      "Electrical inspection and maintenance",
      "Pest control",
      "Water tank cleaning",
      "Relevant facility documentation support",
    ],
    challenges: [
      {
        title: "Fire safety readiness",
        text: "Extinguishers must be inspected and refilled to remain usable in workshops.",
      },
      {
        title: "Electrical inspection",
        text: "Workshop machines and distribution boards need periodic electrical inspection.",
      },
      {
        title: "Pest control",
        text: "Storage and office areas benefit from preventive pest management.",
      },
      {
        title: "Water tank hygiene",
        text: "Utility tanks require documented cleaning cycles.",
      },
    ],
    benefits: [
      "Fire safety equipment kept inspection-ready",
      "Electrical inspection for workshop machines",
      "Preventive pest control",
      "Documented water tank cleaning",
      "Facility documentation support included",
    ],
    seoTitle:
      "Workshop & Production Facility AMC Services in Mumbai | AMC Services Private Limited",
    seoDescription:
      "Industrial AMC services for workshops and production facilities in Mumbai and Navi Mumbai. Fire extinguisher maintenance, electrical inspection, pest control, water tank cleaning and documentation support.",
    keywords: [
      "Workshop AMC Mumbai",
      "Production facility maintenance",
      "Workshop fire safety AMC",
      "Workshop electrical inspection",
      "Workshop pest control",
      "Small factory AMC",
    ],
  },
];

/* =========================================================
   HELPERS
   ========================================================= */

const getCategory = (slug) =>
  industrialCategories.find((c) => c.categorySlug === slug);

const buildFaqs = (category) => {
  const serviceList = category.services
    .slice(0, 3)
    .map((s) => s.toLowerCase())
    .join(", ");

  return [
    {
      question: `What are ${category.name} AMC services?`,
      answer: `${category.name} AMC services are planned maintenance arrangements for selected facility systems and services. Depending on the agreed scope, they may include ${serviceList} and other applicable maintenance activities covered under the AMC.`,
    },
    {
      question: `Which facilities are covered under ${category.shortName} AMC?`,
      answer: `This category is ideal for ${category.idealFor.replace(
        /\.$/,
        ""
      )}. The final AMC scope is discussed according to the specific facility, infrastructure and maintenance frequency.`,
    },
    {
      question: `Can the AMC scope be customised for ${category.shortName}?`,
      answer:
        "Yes. The AMC scope can be customised according to the facility size, number of buildings or units, infrastructure, selected services and maintenance frequency.",
    },
    {
      question: `What maintenance challenges does ${category.shortName} AMC solve?`,
      answer: `Key challenges include ${category.challenges
        .slice(0, 3)
        .map((c) => c.title.toLowerCase())
        .join(", ")}. A scheduled AMC plan addresses these through preventive maintenance.`,
    },
    {
      question: `How is AMC pricing calculated for ${category.shortName}?`,
      answer:
        "Pricing depends on facility size, location, number of units, infrastructure, selected services, service frequency and the agreed scope of work.",
    },
    {
      question: "How can I request an industrial AMC quotation?",
      answer:
        "Contact AMC Services Private Limited with your facility type, location, approximate area and required maintenance services. Our team can review your requirements and coordinate an appropriate AMC proposal.",
    },
  ];
};

/* =========================================================
   STATIC PARAMS + METADATA
   ========================================================= */

export function generateStaticParams() {
  return industrialCategories.map((c) => ({ category: c.categorySlug }));
}

// Each known category is prerendered with its own metadata.
export const dynamicParams = false;

function getCategorySeo(category) {
  const url = `${industrialUrl}/${category.categorySlug}`;
  return {
    url,
    title: category.seoTitle,
    description: category.seoDescription,
    image: heroImage,
    imageAlt: heroImageAlt,
  };
}

export async function generateMetadata({ params }) {
  const { category: slug } = await params;
  const category = getCategory(slug);

  if (!category) {
    return {
      title: { absolute: `Industrial Category Not Found | ${companyName}` },
      robots: { index: false, follow: false },
    };
  }

  const { url, title, description, image, imageAlt } = getCategorySeo(category);

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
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
      url,
      title,
      description,
      images: [{
        url: image,
        width: imageWidth,
        height: imageHeight,
        type: "image/jpeg",
        alt: imageAlt,
      }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image, alt: imageAlt }],
    },
  };
}

// ==========================================
// CATEGORY-SPECIFIC STRUCTURED DATA
// ==========================================

function getCategorySchema(category, faqs) {
  const { url, title, description, image, imageAlt } = getCategorySeo(category);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${siteUrl}/#website` },
        publisher: { "@id": `${siteUrl}/#organization` },
        about: { "@id": `${url}#service` },
        mainEntity: { "@id": `${url}#service` },
        primaryImageOfPage: { "@id": `${url}#primaryimage` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "ImageObject",
        "@id": `${url}#primaryimage`,
        url: image,
        contentUrl: image,
        width: imageWidth,
        height: imageHeight,
        encodingFormat: "image/jpeg",
        caption: imageAlt,
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `${category.name} AMC Services`,
        serviceType: "Industrial Annual Maintenance Contract",
        description,
        url,
        provider: { "@id": `${siteUrl}/#organization` },
        areaServed: [
          { "@type": "City", name: "Mumbai" },
          { "@type": "City", name: "Navi Mumbai" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${category.name} AMC Coverage`,
          itemListElement: category.services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service,
              provider: { "@id": `${siteUrl}/#organization` },
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Sectors", item: `${siteUrl}/sectors` },
          { "@type": "ListItem", position: 3, name: "Industrial", item: industrialUrl },
          { "@type": "ListItem", position: 4, name: category.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };
}

/* =========================================================
   PAGE
   ========================================================= */

export default async function IndustrialCategoryPage({ params }) {
  const { category: slug } = await params;
  const category = getCategory(slug);

  if (!category) notFound();

  const faqs = buildFaqs(category);

  const schema = getCategorySchema(category, faqs);

  const nameParts = category.name.split(" & ");
  const heroLine1 = nameParts.length > 1 ? `${nameParts[0]} &` : nameParts[0];
  const heroLine2 = nameParts.length > 1
    ? `${nameParts.slice(1).join(" & ")} AMC Services`
    : "AMC Services";

  return (
    <div className="indDetailPage">
      <script
        id="amc-industrial-category-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />

      {/* ============ HERO ============ */}
      <section className="idHero">
        <div className="idHeroBg" />
        <div className="idHeroInner">
          <nav className="idBreadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/sectors">Sectors</Link>
            <span>/</span>
            <Link href="/sectors/industrial">Industrial</Link>
            <span>/</span>
            <span className="idBreadcrumbCurrent">{category.shortName}</span>
          </nav>

          <div className="idHeroGrid">
            <div className="idHeroLeft">
              <div className="idBadge">
                <span className="idBadgeDot" />
                {category.name}
              </div>

              <h1 className="idHeroTitle">
                {heroLine1}
                <br />
                <em>{heroLine2}</em>
              </h1>

              <p className="idHeroLead">{category.tagline}</p>

              <div className="idHeroActions">
                <Link href="/quote-cart" className="idBtn idBtnPrimary">
                  Request an AMC Quote <span>↗</span>
                </Link>
                <Link href="/sectors/industrial" className="idBtn idBtnGhost">
                  ← All Industrial Categories
                </Link>
              </div>
            </div>

            <aside className="idHeroSide">
              <div className="idHeroSideLabel">Ideal For</div>
              <p className="idHeroSideText">{category.idealFor}</p>
              <div className="idHeroSideDivider" />
              <div className="idHeroSideMeta">
                <div>
                  <strong>{category.services.length}</strong>
                  <span>Services in scope</span>
                </div>
                <div>
                  <strong>{category.challenges.length}</strong>
                  <span>Key challenges</span>
                </div>
                <div>
                  <strong>01</strong>
                  <span>Coordinated partner</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ============ INTRO ============ */}
      <section className="idIntro">
        <div className="idSectionHead">
          <div className="idSectionKicker">— Overview</div>
          <h2 className="idSectionTitle">
            {category.shortName} maintenance,
            <br />
            <em>planned properly.</em>
          </h2>
        </div>
        <div className="idIntroBody">
          <p>{category.intro}</p>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="idServices">
        <div className="idSectionHead">
          <div className="idSectionKicker">— Services in Scope</div>
          <h2 className="idSectionTitle">
            What your {category.shortName.toLowerCase()} AMC
            <br />
            <em>covers.</em>
          </h2>
          <p className="idSectionLead">
            Final coverage is confirmed based on the facility and the agreed
            maintenance plan.
          </p>
        </div>

        <ul className="idServiceList">
          {category.services.map((service, i) => (
            <li className="idServiceItem" key={service}>
              <span className="idServiceNum">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="idServiceText">{service}</span>
              <span className="idServiceCheck">✓</span>
            </li>
          ))}
        </ul>

        {category.note && (
          <p className="idScopeNote">
            <strong>Note:</strong> {category.note}
          </p>
        )}
      </section>

      {/* ============ CHALLENGES ============ */}
      <section className="idChallenges">
        <div className="idSectionHead">
          <div className="idSectionKicker">— Maintenance Challenges</div>
          <h2 className="idSectionTitle">
            What {category.shortName.toLowerCase()}
            <br />
            <em>typically face.</em>
          </h2>
        </div>

        <div className="idChallengeGrid">
          {category.challenges.map((c, i) => (
            <article className="idChallengeCard" key={c.title}>
              <span className="idChallengeNum">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ============ BENEFITS ============ */}
      <section className="idBenefits">
        <div className="idBenefitsGrid">
          <div className="idBenefitsLeft">
            <div className="idSectionKicker">— Why an AMC</div>
            <h2 className="idSectionTitle">
              Benefits of a
              <br />
              <em>planned AMC plan.</em>
            </h2>
          </div>
          <ul className="idBenefitsList">
            {category.benefits.map((b) => (
              <li key={b}>
                <span className="idBenefitCheck">✓</span>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ RELATED CATEGORIES ============ */}
      <section className="idRelated">
        <div className="idSectionHead">
          <div className="idSectionKicker">— Explore More</div>
          <h2 className="idSectionTitle">
            Other industrial
            <br />
            <em>categories we support.</em>
          </h2>
        </div>

        <div className="idRelatedGrid">
          {industrialCategories
            .filter((c) => c.categorySlug !== category.categorySlug)
            .slice(0, 4)
            .map((item, i) => (
              <Link
                key={item.categorySlug}
                href={`/sectors/industrial/${item.categorySlug}`}
                className="idRelatedCard"
              >
                <span className="idRelatedNum">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{item.name}</h3>
                <p>{item.tagline}</p>
                <span className="idRelatedArrow">Explore ↗</span>
              </Link>
            ))}
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="idFaq">
        <div className="idFaqHead">
          <div className="idSectionKicker">— Frequently Asked Questions</div>
          <h2 className="idSectionTitle">
            {category.shortName} AMC
            <br />
            <em>questions answered.</em>
          </h2>
        </div>

        <div className="idFaqList">
          {faqs.map((faq, i) => (
            <details className="idFaqItem" key={faq.question}>
              <summary>
                <span className="idFaqNum">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="idFaqQ">{faq.question}</span>
                <span className="idFaqToggle" aria-hidden="true" />
              </summary>
              <div className="idFaqAnswer">
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="idCta">
        <div className="idCtaInner">
          <div className="idCtaKicker">— Let's Plan Your AMC</div>
          <h2>
            Get an AMC quote for
            <br />
            <em>your {category.shortName.toLowerCase()}.</em>
          </h2>
          <p>
            Share your facility type, location and required services — our team
            will guide you toward a suitable {category.name.toLowerCase()} AMC
            proposal.
          </p>
          <div className="idCtaActions">
            <Link href="/quote-cart" className="idBtn idBtnLight">
              Request a Quote <span>↗</span>
            </Link>
            <Link href="/sectors/industrial" className="idBtn idBtnOutlineLight">
              View All Categories
            </Link>
          </div>
        </div>
        <div className="idCtaOrb" />
      </section>
    </div>
  );
}