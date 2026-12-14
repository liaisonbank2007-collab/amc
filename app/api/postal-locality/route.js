
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Direct Geoapify API key — no .env required
const GEOAPIFY_API_KEY = "e764305085dd40ecac285fcf9c020921";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    const query = (searchParams.get("q") || "").trim();

    // Validate search query
    if (query.length < 3 || query.length > 150) {
      return NextResponse.json([]);
    }

    // Validate API key
    if (!GEOAPIFY_API_KEY.trim()) {
      return NextResponse.json(
        {
          message: "Please insert your Geoapify API key",
        },
        { status: 500 }
      );
    }

    // Configure Geoapify API parameters
const params = new URLSearchParams({
  text: query,

  // Search across India
  filter: "countrycode:in",

  // Prioritize Mumbai and nearby locations
  bias: "proximity:72.8777,19.0760",

  format: "json",
  lang: "en",
  limit: "20",

  apiKey: GEOAPIFY_API_KEY,
});

    const apiUrl =
      `https://api.geoapify.com/v1/geocode/autocomplete?${params.toString()}`;

    // Fetch location suggestions
    const response = await fetch(apiUrl, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });

    // Handle API errors
    if (!response.ok) {
      console.error("Geoapify API status:", response.status);

      let message = "Geoapify API request failed";

      if (response.status === 401) {
        message = "Invalid Geoapify API key";
      }

      if (response.status === 403) {
        message = "Geoapify API access forbidden";
      }

      if (response.status === 429) {
        message = "Geoapify API request limit reached";
      }

      return NextResponse.json(
        {
          message,
          status: response.status,
        },
        {
          status: response.status === 429 ? 429 : 502,
        }
      );
    }

    const data = await response.json();

    const locations = Array.isArray(data.results)
      ? data.results
      : [];

    // Format results for QuoteModal.jsx
    const results = locations.map((item) => {
      const postcode = String(item.postcode || "").trim();

      // Validate Indian 6-digit PIN code
      const pin = /^[1-9][0-9]{5}$/.test(postcode)
        ? postcode
        : "";

      return {
        id: item.place_id,

        name:
          item.formatted ||
          item.address_line1 ||
          item.name ||
          "",

        locality:
          item.suburb ||
          item.district ||
          item.street ||
          item.name ||
          "",

        pin: pin,

        pincode: pin,

        city:
          item.city ||
          item.town ||
          item.village ||
          item.county ||
          "",

        state: item.state || "",

        district: item.county || "",

        country: item.country || "India",

        address: item.formatted || "",

        latitude: item.lat ?? null,

        longitude: item.lon ?? null,
      };
    });

    // Remove duplicate results
    const uniqueResults = Array.from(
      new Map(
        results.map((item) => [
          `${item.name}-${item.pin}`,
          item,
        ])
      ).values()
    );

    // Prioritize locations with valid PIN codes
    uniqueResults.sort(
      (a, b) => Number(Boolean(b.pin)) - Number(Boolean(a.pin))
    );

    // Return array directly for existing QuoteModal.jsx
    return NextResponse.json(uniqueResults);

  } catch (error) {
    console.error("Geoapify lookup failed:", error.name);

    return NextResponse.json(
      {
        message:
          error.name === "TimeoutError"
            ? "Location API request timed out"
            : "Unable to fetch location details",

        error: error.name,
      },
      { status: 502 }
    );
  }
}
