"use client";

import {
  useEffect,
  useRef,
  useState,
  useId,
} from "react";

import Link from "next/link";

import {
  UserRound,
  ChevronDown,
  ChevronRight,
  LayoutDashboard,
  FileText,
  CreditCard,
  ShieldCheck,
  Receipt,
  LogOut,
} from "lucide-react";

import "./AccountDropdown.scss";

const ACCOUNT_LINKS = [
  {
    label: "My Dashboard",
    icon: LayoutDashboard,
    tab: "dashboard",
  },
  {
    label: "My Profile",
    icon: UserRound,
    tab: "profile",
  },
  {
    label: "Quotation History",
    icon: FileText,
    tab: "quotations",
  },
  {
    label: "Payment History",
    icon: CreditCard,
    tab: "payments",
  },
  {
    label: "My AMC Services",
    icon: ShieldCheck,
    tab: "contracts",
  },
//   {
//     label: "Invoices & Receipts",
//     icon: Receipt,
//     tab: "invoices",
//   },
];

export default function AccountDropdown({
  user,
  onLogout,
}) {
  const [open, setOpen] = useState(false);

  const dropdownRef = useRef(null);
  const menuId = useId();

  useEffect(() => {
    function handleOutside(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener(
      "mousedown",
      handleOutside
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutside
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  // Never show account dropdown without login.

  if (!user) return null;

  const fullName =
    user.fullName ||
    [user.name, user.lastName]
      .filter(Boolean)
      .join(" ") ||
    "AMC Customer";

  const initials = fullName
    .split(/\s+/)
    .slice(0, 2)
    .map((name) => name.charAt(0).toUpperCase())
    .join("");

  const status =
    user.isActive === true
      ? "Active"
      : user.isActive === false
      ? "Inactive"
      : "Unknown";

  return (
    <div
      className="amc-account"
      ref={dropdownRef}
    >
      <button
        type="button"
        className={`amc-account-trigger ${
          open ? "is-open" : ""
        }`}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={menuId}
      >
        <span className="amc-account-avatar">
          {initials || "U"}
        </span>

        <span>My Account</span>

        <ChevronDown size={17} />
      </button>

      {open && (
        <div
          className="amc-account-menu"
          id={menuId}
        >
          <div className="amc-account-header">
            <div className="amc-account-profile-icon">
              <UserRound size={25} />
            </div>

            <div>
              <h3
                style={{
                  textTransform: "capitalize",
                }}
              >
                {fullName}
              </h3>

              <p>{user.email}</p>

              {user.location && (
                <p>{user.location}</p>
              )}

              <span
                className={`amc-account-status ${
                  status === "Active"
                    ? "is-active"
                    : "is-pending"
                }`}
              >
                <i />
                {status}
              </span>
            </div>
          </div>

          <div className="amc-account-links">
            {ACCOUNT_LINKS.map(
              ({ label, icon: Icon, tab }) => (
                <Link
                  key={tab}
                  href={`/my-account?tab=${tab}`}
                  onClick={() => setOpen(false)}
                >
                  <Icon size={19} />

                  <span>{label}</span>

                  <ChevronRight size={15} />
                </Link>
              )
            )}
          </div>

          <div className="amc-account-footer">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onLogout?.();
              }}
            >
              <LogOut size={19} />
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}