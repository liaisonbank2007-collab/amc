import "server-only";
import { cache } from "react";

const API_URL =
  process.env.API_URL || "http://localhost:5000/api";

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  "http://localhost:5000";

export const SERVICES_PATH = "/services";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://liaisonbank.com";

async function fetchAPI(endpoint) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(
      `API request failed: ${response.status}`
    );
  }

  return response.json();
}

// Get all published services
export const getAMCServices = cache(async () => {
  return (await fetchAPI("/public/services")) || [];
});

// Get individual service
export const getAMCServiceBySlug = cache(async (slug) => {
  return fetchAPI(
    `/public/services/${encodeURIComponent(slug)}`
  );
});

// Convert backend image URL
export function getServiceImage(image) {
  if (!image) return null;

  if (image.startsWith("/images/")) {
    return image;
  }

  try {
    const url = new URL(image, BACKEND_URL);

    return ["http:", "https:"].includes(url.protocol)
      ? url.href
      : null;
  } catch {
    return null;
  }
}