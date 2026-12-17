"use client";

// ==========================================
// CONFIGURATION
// ==========================================

export const PREVIEW_MODE = true;

const API_URL = (
  process.env.NEXT_PUBLIC_BACKEND_URL || "/api"
).replace(/\/+$/, "");

// ==========================================
// PREVIEW DATA
// ==========================================

const previewData = {
  profile: {
    payments: [],
  
  },

  // Always fetch real quotations from Frappe.
  quotations: [],

  payments: [
    {
      id: "PAY-00124",
      quotationId: "AMC-QTN-00124",
      service: "Fire Extinguisher Refilling",
      date: "2026-12-16",
      amount: 12500,
      method: "UPI",
      status: "Paid",
    },
    {
      id: "PAY-00118",
      quotationId: "AMC-QTN-00118",
      service: "Electrical Maintenance",
      date: "2026-12-12",
      amount: 18000,
      method: "—",
      status: "Pending",
    },
  ],

  contracts: [
    {
      id: "AMC-2026-00124",
      service: "Fire Extinguisher Refilling",
      startDate: "2026-12-16",
      endDate: "2027-12-15",
      totalVisits: 4,
      completedVisits: 1,
      status: "Active",
    },
  ],

  invoices: [
    {
      id: "INV-2026-00124",
      service: "Fire Extinguisher Refilling",
      date: "2026-12-16",
      amount: 12500,
      status: "Paid",
      downloadUrl: null,
    },
  ],
};

// ==========================================
// AUTHENTICATION TOKEN KEYS
// ==========================================

const AUTH_TOKEN_KEYS = [
  "accessToken",
  "access_token",
  "token",
  "authToken",
  "auth_token",
  "jwt",
  "amc_token",
];

// ==========================================
// GET AUTHENTICATION TOKEN
// ==========================================

function getAuthToken() {
  if (typeof window === "undefined") {
    return null;
  }

  for (const storage of [
    window.localStorage,
    window.sessionStorage,
  ]) {
    for (const key of AUTH_TOKEN_KEYS) {
      const value = storage.getItem(key);

      if (
        value &&
        value !== "undefined" &&
        value !== "null"
      ) {
        return value.trim();
      }
    }
  }

  return null;
}

// ==========================================
// GET REQUEST HEADERS
// ==========================================

function getAuthHeaders(extraHeaders = {}) {
  const headers = {
    Accept: "application/json",
    ...extraHeaders,
  };

  const token = getAuthToken();

  if (token) {
    headers.Authorization = token.startsWith("Bearer ")
      ? token
      : `Bearer ${token}`;
  }

  return headers;
}

// ==========================================
// COMMON API REQUEST
// ==========================================

async function apiRequest(endpoint, options = {}) {
  const url = `${API_URL}${endpoint}`;

  console.log("[Account API] Calling:", url);

  const response = await fetch(url, {
    ...options,

    method: options.method || "GET",

    credentials: "include",

    cache: "no-store",

    headers: getAuthHeaders(options.headers),
  });

  console.log(
    "[Account API] Status:",
    response.status
  );

  const data = await response.json().catch(() => null);

  // ==========================================
  // HANDLE AUTHENTICATION ERRORS
  // ==========================================

  if (response.status === 401) {
    throw new Error(
      "Your session has expired. Please sign in again."
    );
  }

  if (response.status === 403) {
    throw new Error(
      "You do not have permission to access this information."
    );
  }

  if (response.status === 404) {
    throw new Error(
      `API endpoint not found: ${endpoint}`
    );
  }

  // ==========================================
  // HANDLE OTHER API ERRORS
  // ==========================================

  if (!response.ok) {
    const message =
      typeof data?.message === "string"
        ? data.message
        : Array.isArray(data?.message)
        ? data.message.join(", ")
        : `API request failed (${response.status})`;

    throw new Error(message);
  }

  return data;
}

// ==========================================
// COMMON ACCOUNT API REQUEST
// ==========================================

async function request(endpoint, options = {}) {
  return apiRequest(`/account${endpoint}`, options);
}

// ==========================================
// GET REAL AMC QUOTATION HISTORY
// ALWAYS CALL REAL API
// ==========================================

export async function getQuotationHistory() {
  console.log(
    "[Quotation History] Starting API request"
  );

  console.log(
    "[Quotation History] Token available:",
    Boolean(getAuthToken())
  );

  try {
    const data = await apiRequest(
      "/amc/quotation-history",
      {
        method: "GET",
      }
    );

    // Supports both response formats:
    //
    // { message: { quotations: [] } }
    //
    // and
    //
    // { success: true, quotations: [] }

    const result = Array.isArray(data?.quotations)
      ? data
      : data?.message;

    if (!Array.isArray(result?.quotations)) {
      throw new Error(
        "Invalid quotation history response."
      );
    }

    // ==========================================
    // MAP REAL FRAPPE QUOTATIONS
    // ==========================================

    const quotations = result.quotations.map(
      (item) => ({
        id: item.name,

        userId: item.custom_amc_user_id,

        customerName: item.customer_name,

        partyName: item.party_name,

        quotationTo: item.quotation_to,

        date: item.transaction_date,

        validTill: item.valid_till,

        status: item.status || "Unknown",

        workflowState: item.workflow_state,

        amount: Number(item.grand_total || 0),

        currency: item.currency || "INR",

        company: item.company,

        creation: item.creation,

        pdfUrl: item.pdf_link || null,
      })
    );

    // ==========================================
    // SORT LATEST QUOTATIONS FIRST
    // ==========================================

    quotations.sort((a, b) =>
      String(b.creation || b.date || "").localeCompare(
        String(a.creation || a.date || "")
      )
    );

    console.log(
      "[Quotation History] Total quotations:",
      quotations.length
    );

    return {
      success: true,

      userId: result.custom_amc_user_id,

      total: quotations.length,

      quotations,
    };

  } catch (error) {
    console.error(
      "[Quotation History] Error:",
      error.message
    );

    throw error;
  }
}

// ==========================================
// GET REAL AMC QUOTATION SUMMARY
// TOTAL QUOTATIONS AND TOTAL ITEMS
// ALWAYS CALL REAL API
// ==========================================

export async function getQuotationSummary() {
  console.log(
    "[Quotation Summary] Starting API request"
  );

  try {
    // Always call the real backend API.
    // PREVIEW_MODE does not affect this request.

    const data = await apiRequest(
      "/amc/quotation-summary",
      {
        method: "GET",
      }
    );

    // ==========================================
    // FRAPPE RESPONSE FORMAT
    // ==========================================

    // {
    //   "message": {
    //     "total_quotations": 3,
    //     "total_items": 5
    //   }
    // }

    const result = data?.message ?? data;

    // ==========================================
    // VALIDATE RESPONSE
    // ==========================================

    if (
      !result ||
      result.total_quotations == null ||
      result.total_items == null
    ) {
      throw new Error(
        "Invalid quotation summary response."
      );
    }

    // ==========================================
    // MAP QUOTATION SUMMARY
    // ==========================================

    const totalQuotations = Number(
      result.total_quotations
    );

    const totalItems = Number(
      result.total_items
    );

    if (
      !Number.isSafeInteger(totalQuotations) ||
      !Number.isSafeInteger(totalItems) ||
      totalQuotations < 0 ||
      totalItems < 0
    ) {
      throw new Error(
        "Invalid quotation summary counts."
      );
    }

    const summary = {
      success: true,

      totalQuotations,

      totalItems,
    };

    console.log(
      "[Quotation Summary] Result:",
      summary
    );

    return summary;

  } catch (error) {
    console.error(
      "[Quotation Summary] Error:",
      error.message
    );

    throw error;
  }
}


// ==========================================
// GET REAL LOGGED-IN USER FROM SESSION
// ==========================================

export function getSessionUser() {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const storedUser = sessionStorage.getItem("user");

    if (!storedUser) {
      return null;
    }

    const user = JSON.parse(storedUser);

    if (!user || typeof user !== "object" || user.id == null) {
      return null;
    }

    return user;

  } catch (error) {
    console.error(
      "[Account] Unable to read session user:",
      error.message
    );

    return null;
  }
}

// ==========================================
// MAP SESSION USER TO CUSTOMER PROFILE
// ==========================================

export function getSessionProfile() {
  const user = getSessionUser();

  if (!user) {
    return null;
  }

  const fullName = [
    user.name,
    user.lastName,
  ]
    .filter(Boolean)
    .join(" ")
    .trim();

  return {
    id: user.id,

    firstName: user.name || "",

    lastName: user.lastName || "",

    name: fullName || "Customer",

    email: user.email || "",

    phone: user.phone || user.mobile || user.mobileNumber || "",

    location: user.location || "",

    isActive: user.isActive,

    status:
      user.isActive === true
        ? "Active"
        : user.isActive === false
        ? "Inactive"
        : "Unknown",

    verification:
      user.isVerified === true
        ? "Verified"
        : user.isVerified === false
        ? "Pending Verification"
        : "",

    customerType: user.customerType || "",
  };
}

// ==========================================
// GET ACCOUNT DATA
// ==========================================

// ==========================================
// GET ACCOUNT DATA
// ==========================================

export async function getAccountData() {
  const sessionProfile = getSessionProfile();

  if (PREVIEW_MODE) {
    return {
      ...structuredClone(previewData),

      // Always use real session user.
      // Never use the sample profile.
      profile: sessionProfile || {},

      quotations: [],
    };
  }

  const [
    profile,
    payments,
    contracts,
    invoices,
  ] = await Promise.all([
    sessionProfile
      ? Promise.resolve(sessionProfile)
      : request("/profile"),

    request("/payments"),
    request("/contracts"),
    request("/invoices"),
  ]);

  return {
    profile,
    quotations: [],
    payments,
    contracts,
    invoices,
  };
}

// ==========================================
// GET ACCOUNT PROFILE
// ==========================================

// ==========================================
// GET REAL ACCOUNT PROFILE
// ==========================================

export async function getAccountProfile() {
  const sessionProfile = getSessionProfile();

  if (sessionProfile) {
    return sessionProfile;
  }

  if (PREVIEW_MODE) {
    throw new Error(
      "User session not found. Please sign in again."
    );
  }

  return request("/profile");
}

// ==========================================
// GET REAL AMC PAYMENT SUMMARY
// AUTOMATICALLY USE LOGGED-IN USER TOKEN
// ALWAYS CALL REAL API
// ==========================================

export async function getPaymentSummary() {
  console.log(
    "[Payment Summary] Starting API request"
  );

  try {
    const token = getAuthToken();

    if (!token) {
      throw new Error(
        "Please sign in to view your payment summary."
      );
    }

    // Automatically attaches JWT token
    // using getAuthHeaders() inside apiRequest().

    const data = await apiRequest(
      "/amc/payment-summary",
      {
        method: "GET",
      }
    );

    // ==========================================
    // EXTRACT FRAPPE RESPONSE
    // ==========================================

    const result = data?.message ?? data;

    if (
      !result ||
      result.status !== "success" ||
      result.total_paid_amount == null ||
      result.total_unpaid_amount == null ||
      result.quotation_count == null ||
      result.total_quotation_amount == null
    ) {
      throw new Error(
        "Invalid payment summary response."
      );
    }

    // ==========================================
    // MAP PAYMENT SUMMARY
    // ==========================================

    const summary = {
      success: true,

      userId: result.custom_amc_user_id,

      totalPaid: Number(
        result.total_paid_amount
      ),

      totalUnpaid: Number(
        result.total_unpaid_amount
      ),

      quotationCount: Number(
        result.quotation_count
      ),

      totalQuotationAmount: Number(
        result.total_quotation_amount
      ),
    };

    // ==========================================
    // VALIDATE PAYMENT VALUES
    // ==========================================

    if (
      !Number.isFinite(summary.totalPaid) ||
      !Number.isFinite(summary.totalUnpaid) ||
      !Number.isSafeInteger(summary.quotationCount) ||
      summary.quotationCount < 0 ||
      !Number.isFinite(summary.totalQuotationAmount)
    ) {
      throw new Error(
        "Invalid payment summary values."
      );
    }

    console.log(
      "[Payment Summary] Successfully loaded"
    );

    return summary;

  } catch (error) {
    console.error(
      "[Payment Summary] Error:",
      error.message
    );

    throw error;
  }
}

// ==========================================
// GET AMC CONTRACTS
// ==========================================

export async function getAmcContracts() {
  if (PREVIEW_MODE) {
    return structuredClone(previewData.contracts);
  }

  return request("/contracts");
}

// ==========================================
// GET INVOICES
// ==========================================

export async function getInvoices() {
  if (PREVIEW_MODE) {
    return structuredClone(previewData.invoices);
  }

  return request("/invoices");
}

// ==========================================
// LOGOUT ACCOUNT
// ==========================================

export async function logoutAccount() {
  const response = await fetch(
    `${API_URL}/auth/logout`,
    {
      method: "POST",

      credentials: "include",

      headers: getAuthHeaders(),
    }
  );

  if (!response.ok && response.status !== 401) {
    throw new Error("Unable to sign out.");
  }

  // ==========================================
  // CLEAR AUTHENTICATION TOKENS
  // ==========================================

  if (typeof window !== "undefined") {
    for (const key of AUTH_TOKEN_KEYS) {
      localStorage.removeItem(key);
      sessionStorage.removeItem(key);
    }
  }
}



// ==========================================
// GET REAL AMC PAYMENT HISTORY
// ALWAYS CALL REAL API
// AUTOMATICALLY USE JWT TOKEN
// ==========================================

export async function getPaymentHistory() {
  try {
    const token = getAuthToken();

    if (!token) {
      throw new Error(
        "Please sign in to view your payment history."
      );
    }

    const data = await apiRequest(
      "/amc/payment-history",
      {
        method: "GET",
      }
    );

    const result = data?.message ?? data;

    if (
      !result ||
      result.status !== "success" ||
      !Array.isArray(result.data)
    ) {
      throw new Error(
        "Invalid payment history response."
      );
    }

    const payments = result.data.map((item) => ({
      id: item.payment_entry,

      userId: item.custom_amc_user_id,

      date: item.posting_date,

      customer: item.customer,

      customerName: item.customer_name,

      amount: Number(item.paid_amount ?? 0),

      method: item.mode_of_payment || "Not specified",

      referenceNo: item.reference_no || "",

      referenceDate: item.reference_date,

      status: item.status || "Unknown",

      company: item.company,

      references: Array.isArray(item.references)
        ? item.references.map((reference) => ({
            type: reference.reference_doctype,

            name: reference.reference_name,

            grandTotal: Number(
              reference.grand_total ?? 0
            ),

            outstandingAmount: Number(
              reference.outstanding_amount ?? 0
            ),

            allocatedAmount: Number(
              reference.allocated_amount ?? 0
            ),
          }))
        : [],
    }));

    payments.sort((a, b) =>
      String(b.date || "").localeCompare(
        String(a.date || "")
      )
    );

    return {
      success: true,

      userId: result.custom_amc_user_id,

      customer: result.customer,

      customerDetails: result.customer_details,

      totalPaid: Number(result.total_paid_all ?? 0),

      totalCount: Number(
        result.total_count ?? payments.length
      ),

      page: Number(result.page ?? 1),

      pageSize: Number(result.page_size ?? 20),

      pageTotalPaid: Number(
        result.page_total_paid ?? 0
      ),

      payments,
    };

  } catch (error) {
    console.error(
      "[Payment History] Error:",
      error.message
    );

    throw error;
  }
}


// ==========================================
// GET REAL AMC VISIT SUMMARY
// ALWAYS CALL REAL API
// AUTOMATICALLY USE LOGGED-IN USER TOKEN
// ==========================================

export async function getVisitSummary() {
  try {
    const token = getAuthToken();

    if (!token) {
      throw new Error(
        "Please sign in to view your AMC services."
      );
    }

    const data = await apiRequest(
      "/amc/visit-summary",
      {
        method: "GET",
      }
    );

    const result = data?.message ?? data;

    // ==========================================
    // VALIDATE RESPONSE
    // ==========================================

    if (
      !result ||
      !Array.isArray(result.services) ||
      result.total_services == null ||
      result.total_visits == null ||
      result.completed_visits == null ||
      result.pending_visits == null
    ) {
      throw new Error(
        "Invalid AMC visit summary response."
      );
    }

    const count = (value) => {
      const number = Number(value);

      if (
        value == null ||
        !Number.isSafeInteger(number) ||
        number < 0
      ) {
        throw new Error("Invalid AMC visit count.");
      }

      return number;
    };

    // ==========================================
    // MAP AMC SERVICE RECORDS
    // ==========================================

    const services = result.services.map(
      (item, index) => ({
        id: [
          item.service_coordinator,
          item.item_code,
          index,
        ].join("-"),

        serviceCoordinator:
          item.service_coordinator || "",

        itemCode:
          item.item_code || "",

        amcType:
          item.amc_type || "AMC Service",

        amcSubType:
          item.amc_sub_type || "",

        totalVisits:
          count(item.total_visits),

        completedVisits:
          count(item.completed_visits),

        pendingVisits:
          count(item.pending_visits),

        status:
          item.visit_status || "Unknown",
      })
    );

    // ==========================================
    // RETURN AMC VISIT SUMMARY
    // ==========================================

    return {
      success: true,

      userId: result.amc_user_id,

      totalServices:
        count(result.total_services),

      totalVisits:
        count(result.total_visits),

      completedVisits:
        count(result.completed_visits),

      pendingVisits:
        count(result.pending_visits),

      services,
    };

  } catch (error) {
    console.error(
      "[AMC Visit Summary] Error:",
      error.message
    );

    throw error;
  }
}