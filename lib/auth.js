const TOKEN_KEY = "access_token";
const USER_KEY = "user";

export const AUTH_EVENT = "amc-auth-changed";

// ==========================================
// CLEAR AUTHENTICATION
// ==========================================

export const clearAuth = () => {
  if (typeof window === "undefined") return;

  const keys = [
    TOKEN_KEY,
    "token_type",
    USER_KEY,
    "user_id",
    "user_email",
    "full_name",
  ];

  keys.forEach((key) => {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  });

  window.dispatchEvent(new Event(AUTH_EVENT));
};

// ==========================================
// GET CURRENT AUTH STORAGE
// ==========================================

const getAuthStorage = () => {
  if (typeof window === "undefined") return null;

  if (localStorage.getItem(TOKEN_KEY)) {
    return localStorage;
  }

  if (sessionStorage.getItem(TOKEN_KEY)) {
    return sessionStorage;
  }

  return null;
};

// ==========================================
// DECODE JWT
// ==========================================

export const decodeToken = (token) => {
  if (!token) return null;

  try {
    const payload = token.split(".")[1];

    if (!payload) return null;

    const base64 = payload
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    const padded = base64.padEnd(
      Math.ceil(base64.length / 4) * 4,
      "="
    );

    const bytes = Uint8Array.from(
      atob(padded),
      (char) => char.charCodeAt(0)
    );

    return JSON.parse(
      new TextDecoder().decode(bytes)
    );
  } catch {
    return null;
  }
};

// ==========================================
// CHECK TOKEN EXPIRATION
// ==========================================

export const isTokenExpired = (token) => {
  const decoded = decodeToken(token);

  if (
    !decoded ||
    typeof decoded.exp !== "number"
  ) {
    return true;
  }

  return decoded.exp * 1000 <= Date.now();
};

// ==========================================
// SAVE LOGIN RESPONSE
// ==========================================

export const saveAuth = (
  data,
  rememberMe = false
) => {
  if (typeof window === "undefined") return;

  const token = data?.access_token;

  if (
    typeof token !== "string" ||
    !token ||
    isTokenExpired(token)
  ) {
    throw new Error(
      "Invalid or expired access token"
    );
  }

  clearAuth();

  const storage = rememberMe
    ? localStorage
    : sessionStorage;

  storage.setItem(TOKEN_KEY, token);

  storage.setItem(
    "token_type",
    data.token_type || "Bearer"
  );

  // Store actual user information from login.

  if (data.user) {
    const user = {
      id: data.user.id,
      name: data.user.name,
      lastName: data.user.lastName,
      email: data.user.email,
      location: data.user.location,
      isActive: data.user.isActive,
    };

    storage.setItem(
      USER_KEY,
      JSON.stringify(user)
    );
  }

  window.dispatchEvent(new Event(AUTH_EVENT));
};

// ==========================================
// GET ACCESS TOKEN
// ==========================================

export const getAccessToken = () => {
  const storage = getAuthStorage();

  return storage?.getItem(TOKEN_KEY) || null;
};

// ==========================================
// CHECK LOGIN STATUS
// ==========================================

export const isUserLoggedIn = () => {
  if (typeof window === "undefined") {
    return false;
  }

  const token = getAccessToken();

  if (!token) return false;

  if (isTokenExpired(token)) {
    clearAuth();
    return false;
  }

  return true;
};

// ==========================================
// GET LOGGED-IN USER
// ==========================================

export const getUser = () => {
  if (!isUserLoggedIn()) return null;

  const token = getAccessToken();

  const decoded = decodeToken(token);

  if (!decoded) return null;

  const storage = getAuthStorage();

  let storedUser = {};

  try {
    const rawUser = storage?.getItem(USER_KEY);

    if (rawUser) {
      const parsed = JSON.parse(rawUser);

      if (
        parsed &&
        String(parsed.id) === String(decoded.sub)
      ) {
        storedUser = parsed;
      }
    }
  } catch {
    storedUser = {};
  }

  const fullName = [
    storedUser.name,
    storedUser.lastName,
  ]
    .filter(Boolean)
    .join(" ");

  return {
    ...storedUser,

    id: decoded.sub,

    email: decoded.email || storedUser.email,

    name: storedUser.name || "AMC Customer",

    lastName: storedUser.lastName || "",

    fullName: fullName || "AMC Customer",

    location: storedUser.location || "",

    isActive: storedUser.isActive ?? null,

    status:
      storedUser.isActive === true
        ? "Active"
        : storedUser.isActive === false
        ? "Inactive"
        : "Unknown",
  };
};

// ==========================================
// GET USER ID
// ==========================================

export const getUserId = () => {
  return getUser()?.id ?? null;
};

// ==========================================
// GET USER EMAIL
// ==========================================

export const getUserEmail = () => {
  return getUser()?.email ?? null;
};

// ==========================================
// AUTHORIZATION HEADERS
// ==========================================

export const getAuthHeaders = () => {
  const token = isUserLoggedIn()
    ? getAccessToken()
    : null;

  return {
    "Content-Type": "application/json",

    ...(token && {
      Authorization: `Bearer ${token}`,
    }),
  };
};

// ==========================================
// LOGOUT
// ==========================================

export const logout = () => {
  if (typeof window === "undefined") return;

  clearAuth();

  window.location.href = "/login";
};