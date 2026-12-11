import AboutUsPage from "@/components/AboutUsPage/AboutUsPage";

// ==========================================
// PAGE SEO CONFIGURATION
// ==========================================

const siteUrl = "https://amc.liaisonbank.com";

const pageUrl = `${siteUrl}/about-us`;

const siteName = "Liaison Bank AMC";

const seoTitle = "About Us – AMC Services in Mumbai";

const seoDescription =
  "Discover Liaison Bank AMC, offering annual maintenance contracts, fire safety, electrical audits, pest control and facility maintenance in Mumbai and Navi Mumbai.";

const ogImage = "/images/amc-og-image.png";

// ==========================================
// PAGE METADATA
// ==========================================

export const metadata = {
  title: seoTitle,

  description: seoDescription,

keywords: [
  // ==========================================
  // 01. BRAND & COMPANY IDENTITY (20)
  // ==========================================

  "Liaison Bank AMC",
  "About Liaison Bank AMC",
  "About Liaison Bank",
  "LiaisonBank AMC",
  "Liaison Bank Maintenance Services",
  "Liaison Bank Annual Maintenance Services",
  "Liaison Bank Annual Maintenance Contract",
  "Liaison Bank Facility Maintenance",
  "Liaison Bank Business Maintenance",
  "Liaison Bank AMC Company",
  "Liaison Bank AMC Solutions",
  "Liaison Bank AMC Platform",
  "Liaison Bank Service Provider",
  "Liaison Bank Maintenance Company",
  "Liaison Bank Business Solutions",
  "Liaison Bank Commercial Maintenance",
  "Liaison Bank Industrial Maintenance",
  "Liaison Bank Safety Services",
  "Liaison Bank Mission and Vision",
  "Liaison Bank Company Profile",

  // ==========================================
  // 02. ANNUAL MAINTENANCE CONTRACT (20)
  // ==========================================

  "Annual Maintenance Contract",
  "Annual Maintenance Contract Services",
  "Annual Maintenance Contract Company",
  "Annual Maintenance Contract Provider",
  "Annual Maintenance Contract Solutions",
  "AMC Services",
  "AMC Service Provider",
  "AMC Maintenance Company",
  "AMC Service Company",
  "Professional AMC Services",
  "Integrated AMC Services",
  "Comprehensive AMC Solutions",
  "Business AMC Services",
  "Commercial AMC Services",
  "Industrial AMC Services",
  "Corporate AMC Services",
  "Multi Service AMC Provider",
  "Customized AMC Solutions",
  "Annual Maintenance Service Plans",
  "Annual Maintenance Contracts for Businesses",

  // ==========================================
  // 03. LOCATION BASED KEYWORDS (20)
  // ==========================================

  "AMC Services in Mumbai",
  "AMC Services in Navi Mumbai",
  "AMC Company in Mumbai",
  "AMC Company in Navi Mumbai",
  "Annual Maintenance Contract Mumbai",
  "Annual Maintenance Contract Navi Mumbai",
  "AMC Service Provider Mumbai",
  "AMC Service Provider Navi Mumbai",
  "Maintenance Company in Mumbai",
  "Maintenance Company in Navi Mumbai",
  "Facility Maintenance Services Mumbai",
  "Facility Maintenance Services Navi Mumbai",
  "Business Maintenance Services Mumbai",
  "Business Maintenance Services Navi Mumbai",
  "Commercial AMC Services Mumbai",
  "Commercial AMC Services Navi Mumbai",
  "Industrial AMC Services Mumbai",
  "Corporate AMC Services Mumbai",
  "Liaison Bank AMC Mumbai",
  "Liaison Bank AMC Navi Mumbai",

  // ==========================================
  // 04. FACILITY & BUSINESS MAINTENANCE (20)
  // ==========================================

  "Facility Maintenance Services",
  "Facility Maintenance Company",
  "Facility Maintenance Solutions",
  "Integrated Facility Maintenance",
  "Commercial Facility Maintenance",
  "Industrial Facility Maintenance",
  "Business Facility Maintenance",
  "Building Maintenance Services",
  "Commercial Building Maintenance",
  "Corporate Building Maintenance",
  "Business Maintenance Services",
  "Business Maintenance Solutions",
  "Professional Maintenance Services",
  "Preventive Maintenance Services",
  "Scheduled Maintenance Services",
  "Planned Maintenance Services",
  "Recurring Maintenance Services",
  "Integrated Business Maintenance",
  "Commercial Property Maintenance",
  "Essential Business Maintenance Services",

  // ==========================================
  // 05. FIRE SAFETY & MAINTENANCE (20)
  // ==========================================

  "Fire Safety AMC Services",
  "Fire Safety Maintenance Services",
  "Fire Protection Maintenance Services",
  "Fire Extinguisher Refilling",
  "Fire Extinguisher Maintenance",
  "Fire Extinguisher AMC Services",
  "Commercial Fire Extinguisher Services",
  "Fire Safety Audit Services",
  "Fire Safety Inspection Services",
  "Fire Safety Compliance Support",
  "Business Fire Safety Services",
  "Commercial Fire Safety Maintenance",
  "Industrial Fire Safety Maintenance",
  "Fire Safety Maintenance Company",
  "Fire Safety AMC Mumbai",
  "Fire Safety AMC Navi Mumbai",
  "Fire Extinguisher Refilling Mumbai",
  "Fire Extinguisher Refilling Navi Mumbai",
  "Fire Safety Audit Mumbai",
  "Fire Safety Audit Navi Mumbai",

  // ==========================================
  // 06. ELECTRICAL & PNG MAINTENANCE (20)
  // ==========================================

  "Electrical Audit Services",
  "Electrical Safety Audit",
  "Electrical Maintenance Services",
  "Electrical AMC Services",
  "Electrical Inspection Services",
  "Commercial Electrical Audit",
  "Industrial Electrical Audit",
  "Electrical Infrastructure Maintenance",
  "Electrical Safety Compliance Support",
  "Electrical Audit Mumbai",
  "Electrical Audit Navi Mumbai",
  "Electrical AMC Mumbai",
  "PNG Infrastructure Audit",
  "PNG Maintenance Services",
  "PNG AMC Services",
  "Gas Pipeline Inspection Services",
  "Commercial Gas Pipeline Maintenance",
  "Gas Infrastructure Safety Audit",
  "PNG Infrastructure Audit Mumbai",
  "PNG Infrastructure Audit Navi Mumbai",

  // ==========================================
  // 07. PEST CONTROL, WATER TANK & LICENSE (20)
  // ==========================================

  "Pest Control AMC Services",
  "Commercial Pest Control Services",
  "Industrial Pest Control Services",
  "Preventive Pest Management",
  "Business Pest Control Solutions",
  "Pest Control Maintenance Services",
  "Pest Control AMC Mumbai",
  "Pest Control AMC Navi Mumbai",
  "Water Tank Cleaning Services",
  "Commercial Water Tank Cleaning",
  "Industrial Water Tank Cleaning",
  "Water Tank Maintenance Services",
  "Water Tank Cleaning AMC",
  "Scheduled Water Tank Cleaning",
  "Water Tank Cleaning Mumbai",
  "Water Tank Cleaning Navi Mumbai",
  "License Renewal Assistance",
  "Business License Renewal Support",
  "Commercial License Renewal Assistance",
  "Business Certification Assistance",

  // ==========================================
  // 08. INDUSTRY SPECIFIC AMC SERVICES (20)
  // ==========================================

  "Restaurant AMC Services",
  "Hotel AMC Services",
  "Cafe AMC Services",
  "Cloud Kitchen AMC Services",
  "Commercial Kitchen AMC Services",
  "Bakery AMC Services",
  "Food and Beverage AMC Services",
  "Hospitality AMC Services",
  "Resort Maintenance Services",
  "Banquet Hall AMC Services",
  "Hospital AMC Services",
  "Healthcare Facility Maintenance",
  "Clinic AMC Services",
  "Corporate Office AMC Services",
  "IT Park Maintenance Services",
  "Shopping Mall AMC Services",
  "Retail Store AMC Services",
  "Factory AMC Services",
  "Warehouse AMC Services",
  "Educational Institution AMC Services",

  // ==========================================
  // 09. MAINTENANCE PLANNING & COMPLIANCE (20)
  // ==========================================

  "Business Safety and Compliance Services",
  "Commercial Maintenance Compliance",
  "Industrial Maintenance Compliance",
  "Business Operational Maintenance",
  "Business Maintenance Planning",
  "Preventive Maintenance Planning",
  "Annual Maintenance Planning",
  "Maintenance Service Coordination",
  "Professional Service Coordination",
  "Maintenance Documentation Services",
  "Maintenance Inspection Reports",
  "Business Maintenance Support",
  "Facility Safety Maintenance",
  "Operational Maintenance Support",
  "Maintenance Assessment Services",
  "Maintenance Quotation Services",
  "Multi Location Maintenance Support",
  "Centralized Maintenance Management",
  "Customer Focused Maintenance Services",
  "Long Term Maintenance Solutions",

  // ==========================================
  // 10. LONG TAIL & SEARCH INTENT (20)
  // ==========================================

  "About Liaison Bank Annual Maintenance Services",
  "Who is Liaison Bank AMC",
  "What is Liaison Bank AMC",
  "What Services Does Liaison Bank Provide",
  "Why Choose Liaison Bank AMC",
  "How Liaison Bank AMC Works",
  "Benefits of Liaison Bank AMC Services",
  "Annual Maintenance Services for Commercial Businesses",
  "Annual Maintenance Services for Industrial Facilities",
  "Integrated Maintenance Solutions for Businesses",
  "Multiple AMC Services Under One Platform",
  "One Stop Business Maintenance Solutions",
  "Annual Maintenance Contracts for Restaurants",
  "Annual Maintenance Contracts for Hotels",
  "Annual Maintenance Contracts for Hospitals",
  "Annual Maintenance Contracts for Corporate Offices",
  "Annual Maintenance Contracts for Factories",
  "Annual Maintenance Contracts for Educational Institutions",
  "Professional AMC Service Provider in Mumbai",
  "Request Annual Maintenance Contract Quotation",
],

  // ========================================
  // CANONICAL URL
  // ========================================

  alternates: {
    canonical: pageUrl,
  },

  // ========================================
  // SEARCH ENGINE ROBOTS
  // ========================================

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

  // ========================================
  // OPEN GRAPH SEO
  // ========================================

  openGraph: {
    type: "website",

    locale: "en_IN",

    url: pageUrl,

    siteName: siteName,

    title: `${seoTitle} | Liaison Bank`,

    description: seoDescription,

    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "About Liaison Bank AMC Maintenance Services",
        type: "image/png",
      },
    ],
  },

  // ========================================
  // TWITTER / X SEO
  // ========================================

  twitter: {
    card: "summary_large_image",

    title: `${seoTitle} | Liaison Bank`,

    description: seoDescription,

    images: [ogImage],
  },
};

// ==========================================
// ABOUT PAGE STRUCTURED DATA
// ==========================================

const aboutPageSchema = {
  "@context": "https://schema.org",

  "@type": "AboutPage",

  "@id": `${pageUrl}/#webpage`,

  url: pageUrl,

  name: `${seoTitle} | Liaison Bank`,

  description: seoDescription,

  inLanguage: "en-IN",

  isPartOf: {
    "@id": `${siteUrl}/#website`,
  },

  about: {
    "@id": `${siteUrl}/#organization`,
  },

  mainEntity: {
    "@id": `${siteUrl}/#organization`,
  },

  publisher: {
    "@id": `${siteUrl}/#organization`,
  },

  breadcrumb: {
    "@id": `${pageUrl}/#breadcrumb`,
  },
};

// ==========================================
// BREADCRUMB STRUCTURED DATA
// ==========================================

const breadcrumbSchema = {
  "@context": "https://schema.org",

  "@type": "BreadcrumbList",

  "@id": `${pageUrl}/#breadcrumb`,

  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: siteUrl,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "About Us",
      item: pageUrl,
    },
  ],
};

// ==========================================
// PAGE COMPONENT
// ==========================================

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            aboutPageSchema,
            breadcrumbSchema,
          ]).replace(/</g, "\\u003c"),
        }}
      />

      <AboutUsPage />
    </>
  );
}