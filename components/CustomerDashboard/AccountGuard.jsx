"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  useRouter,
  usePathname,
} from "next/navigation";

import { RefreshCw } from "lucide-react";

import {
  isUserLoggedIn,
  getAccessToken,
  AUTH_EVENT,
} from "@/lib/auth";

export default function AccountGuard({ children }) {
  const router = useRouter();
  const pathname = usePathname();

  const [checking, setChecking] = useState(true);
  const [session, setSession] = useState(null);

  useEffect(() => {
    function checkAuth() {
      const loggedIn = isUserLoggedIn();

      if (!loggedIn) {
        setSession(null);
        setChecking(false);

        const redirect =
          window.location.pathname +
          window.location.search;

        router.replace(
          `/login?redirect=${encodeURIComponent(redirect)}`
        );

        return;
      }

      setSession(getAccessToken());
      setChecking(false);
    }

    // INITIAL AUTHENTICATION CHECK

    checkAuth();

    // LOGIN AND LOGOUT EVENTS

    window.addEventListener(
      AUTH_EVENT,
      checkAuth
    );

    window.addEventListener(
      "storage",
      checkAuth
    );

    window.addEventListener(
      "focus",
      checkAuth
    );

    // CHECK TOKEN EXPIRATION

    const interval = window.setInterval(
      checkAuth,
      15000
    );

    return () => {
      window.removeEventListener(
        AUTH_EVENT,
        checkAuth
      );

      window.removeEventListener(
        "storage",
        checkAuth
      );

      window.removeEventListener(
        "focus",
        checkAuth
      );

      window.clearInterval(interval);
    };
  }, [router, pathname]);

  if (checking) {
    return (
      <div
        role="status"
        style={{
          minHeight: "65vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "15px",
          fontFamily: "Barlow, Arial, sans-serif",
          color: "#e87500",
        }}
      >
        <RefreshCw
          size={32}
          className="cd-spinner"
        />

        <h3>Loading your account...</h3>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div key={session}>
      {children}
    </div>
  );
}