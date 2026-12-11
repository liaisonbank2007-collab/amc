import "server-only";
import { cache } from "react";

const API_URL = (process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || "").trim().replace(/\/+$/, "");
if (!API_URL) throw new Error("BACKEND_URL is missing from .env");
const BACKEND_ORIGIN = new URL(API_URL).origin;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://liaisonbank.com").replace(/\/+$/, "");
export const SERVICES_PATH = "/services";

async function fetchAPI(endpoint, allow404 = false) {
  const url = `${API_URL}/${endpoint.replace(/^\/+/, "")}`;
  console.log("[AMC API] GET", url);
  const response = await fetch(url, { headers: { Accept: "application/json" }, cache: "no-store" });
  console.log("[AMC API] Status", response.status, url);
  if (response.status === 404 && allow404) {
    console.warn("[AMC API] Backend returned 404:", url);
    return null;
  }
  if (!response.ok) throw new Error(`AMC API ${response.status}: ${url}`);
  return response.json();
}

export const getAMCServices = cache(async () => {
  const response = await fetchAPI("public/services");
  const data = response?.data ?? response;
  const list = Array.isArray(data) ? data : data?.services;
  if (!Array.isArray(list)) throw new Error("Invalid services list response");
  return list;
});

export const getAMCServiceBySlug = cache(async (slug) => {
  console.log("[AMC DETAIL] Requested slug:", slug);
  if (typeof slug !== "string" || !slug.trim()) throw new Error("Missing dynamic route slug");
  const response = await fetchAPI(`public/services/${encodeURIComponent(slug.trim())}`, true);
  if (response === null) return null;
  const data = response.data ?? response;
  console.log("[AMC DETAIL] Response keys:", Object.keys(data));
  const service = data.service ?? data;
  const page = data.page ?? service.page ?? (Array.isArray(data.sections) ? data : null);
  if (!page || !Array.isArray(page.sections)) {
    throw new Error(`Invalid service response for ${slug}: expected page.sections or sections. Check backend JSON.`);
  }
  return { ...service, slug: service.slug ?? slug, page };
});

export function getServiceImage(image) {
  if (typeof image !== "string" || !image.trim()) return null;
  if (image.trim().startsWith("/images/")) return image.trim();
  try {
    const url = new URL(image.trim(), `${BACKEND_ORIGIN}/`);
    return ["http:", "https:"].includes(url.protocol) ? url.href : null;
  } catch { return null; }
}
