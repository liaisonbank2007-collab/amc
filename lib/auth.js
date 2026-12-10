const TOKEN_KEY = "access_token";

// Clear authentication and previously stored user details
export const clearAuth = () => {
  if (typeof window === "undefined") return;

  const keys = [
    TOKEN_KEY,
    "token_type",
    "user",
    "user_id",
    "user_email",
    "full_name",
  ];

  keys.forEach((key) => {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  });
};

// Store only access token
export const saveAuth = (data, rememberMe = false) => {
  if (typeof window === "undefined") return;

  const token = data?.access_token;

  if (typeof token !== "string" || !token) {
    throw new Error("Invalid access token");
  }

  clearAuth();

  const storage = rememberMe
    ? localStorage
    : sessionStorage;

  storage.setItem(TOKEN_KEY, token);
};

// Get access token
export const getAccessToken = () => {
  if (typeof window === "undefined") return null;

  return (
    localStorage.getItem(TOKEN_KEY) ||
    sessionStorage.getItem(TOKEN_KEY)
  );
};

// Decode JWT payload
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

// Check token expiration
export const isTokenExpired = (token) => {
  const decoded = decodeToken(token);

  if (!decoded || typeof decoded.exp !== "number") {
    return true;
  }

  return decoded.exp * 1000 <= Date.now();
};

// Check login status
export const isUserLoggedIn = () => {
  if (typeof window === "undefined") return false;

  const token = getAccessToken();

  if (!token) return false;

  if (isTokenExpired(token)) {
    clearAuth();
    return false;
  }

  return true;
};

// Get user information available inside JWT
export const getUser = () => {
  if (!isUserLoggedIn()) return null;

  const decoded = decodeToken(getAccessToken());

  if (!decoded) return null;

  return {
    id: decoded.sub,
    email: decoded.email,
  };
};

// Get user ID directly from JWT
export const getUserId = () => {
  return getUser()?.id ?? null;
};

// Get user email directly from JWT
export const getUserEmail = () => {
  return getUser()?.email ?? null;
};

// Get authorization headers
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

// Logout
export const logout = () => {
  if (typeof window === "undefined") return;

  clearAuth();

  window.location.href = "/login";
};