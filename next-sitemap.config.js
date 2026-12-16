/** @type {import('next-sitemap').IConfig} */

// ==========================================
// WEBSITE CONFIGURATION
// ==========================================

const SITE_URL = "https://amc.liaisonbank.com";

const API_URL = (
  process.env.SITEMAP_API_URL ||
  "https://amc.liaisonbank.com/api"
).replace(/\/+$/, "");

// ==========================================
// EXCLUDED ROUTES
// ==========================================

const EXCLUDED_PATHS = [
  "/api",
  "/api/*",
  "/admin",
  "/admin/*",
  "/login",
  "/register",
  "/password-reset",
  "/quote-cart",
  "/cart",
  "/checkout",
  "/dashboard",
  "/dashboard/*",
  "/account",
  "/account/*",
  "/robots.txt",
  "/sitemap.xml",
  "/sitemap-*.xml",
  "/_not-found",
  "/404",
  "/500",
];

// ==========================================
// FETCH BACKEND DATA
// ==========================================

async function fetchJSON(url) {
  const response = await fetch(url, {
    method: "GET",

    headers: {
      Accept: "application/json",
    },

    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    throw new Error(
      `API request failed: ${response.status} - ${url}`
    );
  }

  return response.json();
}

// ==========================================
// NORMALIZE API RESPONSE
// ==========================================

function getArray(payload) {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (Array.isArray(payload?.data)) {
    return payload.data;
  }

  if (Array.isArray(payload?.services)) {
    return payload.services;
  }

  if (Array.isArray(payload?.data?.services)) {
    return payload.data.services;
  }

  throw new Error("Unexpected services API response");
}

// ==========================================
// VALIDATE SLUG
// ==========================================

function isValidSlug(slug) {
  return (
    typeof slug === "string" &&
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(slug)
  );
}

// ==========================================
// FETCH DYNAMIC SERVICE ROUTES
// ==========================================

async function getDynamicServicePaths() {
  const paths = new Set();

  console.log("[SITEMAP] Fetching AMC services...");

  const payload = await fetchJSON(
    `${API_URL}/public/services`
  );

  const services = getArray(payload);

  console.log(
    `[SITEMAP] Found ${services.length} services`
  );

  for (const service of services) {
    if (!isValidSlug(service?.slug)) {
      continue;
    }

    if (
      service.isActive === false ||
      service.isPublished === false
    ) {
      continue;
    }

    const slug = service.slug;

    // Fetch individual service details.
    const detailPayload = await fetchJSON(
      `${API_URL}/public/services/${encodeURIComponent(slug)}`
    );

    const detail =
      detailPayload?.data ??
      detailPayload?.service ??
      detailPayload;

    const page = detail?.page;

    // Skip services without published page content.
    if (!page) {
      continue;
    }

    // Skip non-indexable pages.
    if (
      page.isPublished === false ||
      page.robotsIndex === false
    ) {
      continue;
    }

    const path = `/services/${slug}`;

    // Do not include URLs canonicalized to another page.
    if (page.canonicalUrl) {
      const canonical = new URL(
        page.canonicalUrl,
        SITE_URL
      );

      const expected = new URL(path, SITE_URL);

      if (
        canonical.origin !== expected.origin ||
        canonical.pathname.replace(/\/+$/, "") !==
          expected.pathname.replace(/\/+$/, "") ||
        canonical.search ||
        canonical.hash
      ) {
        console.warn(
          `[SITEMAP] Skipping non-canonical URL: ${path}`
        );

        continue;
      }
    }

    paths.add(path);

    console.log(`[SITEMAP] Added: ${path}`);
  }

  return [...paths];
}

// ==========================================
// SITEMAP CONFIGURATION
// ==========================================

module.exports = {
  siteUrl: SITE_URL,

  sourceDir: ".next",

  outDir: "public",

  generateRobotsTxt: true,

  generateIndexSitemap: false,

  sitemapSize: 5000,

  autoLastmod: false,

  changefreq: "weekly",

  priority: 0.7,

  trailingSlash: false,

  exclude: EXCLUDED_PATHS,

  // ========================================
  // AUTOMATIC PAGE PRIORITIES
  // ========================================

  transform: async (config, path) => {
    let priority = 0.7;
    let changefreq = "weekly";

    // Exclude unresolved dynamic route patterns.
    if (
      path.includes("[") ||
      path.includes("]")
    ) {
      return null;
    }

    // Homepage
    if (path === "/") {
      priority = 1.0;
      changefreq = "daily";
    }

    // Service pages
    else if (
      path === "/services" ||
      path.startsWith("/services/") ||
      path.startsWith("/amc/")
    ) {
      priority = 0.9;
      changefreq = "weekly";
    }

    // Location pages
    else if (
      path === "/locations" ||
      path.startsWith("/locations/")
    ) {
      priority = 0.8;
      changefreq = "weekly";
    }

    // Sector pages
    else if (
      path === "/sectors" ||
      path.startsWith("/sectors/")
    ) {
      priority = 0.8;
      changefreq = "weekly";
    }

    // Article pages
    else if (
      path === "/articles" ||
      path.startsWith("/articles/")
    ) {
      priority = 0.7;
      changefreq = "weekly";
    }

    // Company pages
    else if (
      path === "/about-us" ||
      path === "/contact"
    ) {
      priority = 0.8;
      changefreq = "monthly";
    }

    // Legal pages
    else if (
      path === "/privacy-policy" ||
      path === "/terms-and-conditions"
    ) {
      priority = 0.3;
      changefreq = "monthly";
    }

    return {
      loc: path,
      changefreq,
      priority,
    };
  },

  // ========================================
  // STATIC + DYNAMIC SERVICE URLS
  // ========================================

  additionalPaths: async (config) => {
    const paths = new Set([
      "/",
      "/services",
    ]);

    const dynamicPaths =
      await getDynamicServicePaths();

    dynamicPaths.forEach((path) => {
      paths.add(path);
    });

    const entries = await Promise.all(
      [...paths].map((path) =>
        config.transform(config, path)
      )
    );

    console.log(
      `[SITEMAP] Dynamic service URLs: ${dynamicPaths.length}`
    );

    console.log(
      `[SITEMAP] Additional URLs: ${paths.size}`
    );

    return entries.filter(Boolean);
  },

  // ========================================
  // ROBOTS.TXT CONFIGURATION
  // ========================================

  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",

        allow: "/",

        disallow: [
          "/admin",
          "/admin/",
          "/api",
          "/api/",
          "/login",
          "/register",
          "/password-reset",
          "/quote-cart",
          "/cart",
          "/checkout",
          "/dashboard",
          "/dashboard/",
          "/account",
          "/account/",
        ],
      },
    ],
  },
};