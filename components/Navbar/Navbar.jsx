"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Search, X, Menu, UserCircle, ChevronRight, ChevronDown, ShoppingCart, LayoutGrid, Flame, Zap, Droplets, Bug, FileCheck, Wrench } from "lucide-react";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import {
  isUserLoggedIn,
  getUser,
  clearAuth,
  AUTH_EVENT,
} from "@/lib/auth";
import "./Navbar.scss";
import "./NavbarCartFooter.scss";
import NavbarServiceItems from "./NavbarServiceItems";
import { addToCart } from "@/lib/cart";
import { monthsToDurationValue } from "@/lib/calculations";
import SupplierRegistration from "@/components/SupplierRegistration/SupplierRegistration";
import AssociationRegistration from "@/components/AssociationRegistration/AssociationRegistration";
import AccountDropdown from "@/components/CustomerDashboard/AccountDropdown";
/* External links must NOT use next/link */
function SmartLink({ href, external, children, className, onClick, ...rest }) {
  if (!href) {
    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.warn("SmartLink: missing href", { children });
    }
    return null;
  }

  if (external) {
    return (
      <a
        href={href}
        className={className}
        onClick={onClick}
        target="_blank"
        rel="noopener noreferrer"
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} onClick={onClick} {...rest}>
      {children}
    </Link>
  );
}

export default function AMCNavbar() {
  const router = useRouter();
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [expandedService, setExpandedService] = useState(null);
  const [drawerCartAdded, setDrawerCartAdded] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [user, setUser] = useState(null);

const [authReady, setAuthReady] = useState(false);

  const [services, setServices] = useState([]);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef(null);
  const matches = services.filter(s => `${s.name} ${s.desc}`.toLowerCase().includes(query.trim().toLowerCase()));
  useEffect(() => {
    const close = e => { if (!searchRef.current?.contains(e.target)) setSearchOpen(false); };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);
  const serviceIcon = name => /fire|png|gas/i.test(name) ? Flame : /electric/i.test(name) ? Zap : /water|tank/i.test(name) ? Droplets : /pest/i.test(name) ? Bug : /licen/i.test(name) ? FileCheck : Wrench;

const [supplierModalOpen, setSupplierModalOpen] =
  useState(false);

  const [associationModalOpen, setAssociationModalOpen] =
  useState(false);



  useEffect(() => {
    const controller = new AbortController();
    const fetchServices = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/services`,
          { signal: controller.signal }
        );
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const json = await response.json();
        const raw = [json, json?.data, json?.message,
          json?.data?.services, json?.message?.services].find(Array.isArray) || [];
        const mapped = raw.map((item) => {
          const name = typeof item === "string" ? item :
            item.amc_type || item.amcType || item.name || item.title || "";
          const slug = item?.slug || String(name).toLowerCase().trim()
            .replace(/\u00a0/g, " ").replace(/\s+/g, "-")
            .replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-")
            .replace(/^-|-$/g, "");
          return {
            name, slug,
            href: `/services/${slug}`,
            desc: item?.description || item?.amc_type_description ||
              item?.short_description || `Annual maintenance contract covering ${name.toLowerCase()}.`,
          };
        }).filter((service) => service.name && service.slug);
        if (!controller.signal.aborted) {
          setServices(Array.from(new Map(mapped.map((service) => [service.slug, service])).values()));
        }
      } catch (error) {
        if (!controller.signal.aborted) console.error("Failed to fetch navbar services:", error);
      }
    };
    fetchServices();
    return () => controller.abort();
  }, []);


  const lastScrollY = useRef(0);
  const closeTimer = useRef(null);
  const servicesRef = useRef(null);

  /* ---------- bootstrap ---------- */
  useEffect(() => { setMounted(true); }, []);

  // Synchronize authentication and session user.
  const syncAuth = useCallback(() => {
    try {
      const loggedIn = Boolean(isUserLoggedIn());
      setIsLoggedIn(loggedIn);
      setUser(loggedIn ? getUser() || null : null);
    } catch (error) {
      console.error("Authentication sync failed:", error);
      setIsLoggedIn(false);
      setUser(null);
    } finally {
      setAuthReady(true);
    }
  }, []);

  useEffect(() => {
    syncAuth();
    window.addEventListener("storage", syncAuth);
    window.addEventListener("focus", syncAuth);
    window.addEventListener(AUTH_EVENT, syncAuth);
    return () => {
      window.removeEventListener("storage", syncAuth);
      window.removeEventListener("focus", syncAuth);
      window.removeEventListener(AUTH_EVENT, syncAuth);
    };
  }, [syncAuth]);

  useEffect(() => {
    syncAuth();
  }, [pathname, syncAuth]);

  /* ---------- scroll ---------- */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setHidden(false);
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  /* ---------- body lock ---------- */
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [menuOpen]);

  /* ---------- ESC ---------- */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setSearchOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* ---------- click outside mega menu ---------- */
  useEffect(() => {
    if (!servicesOpen) return;
    const onDown = (e) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [servicesOpen]);

  useEffect(() => {
    if (!menuOpen) {
      setExpandedService(null);
      setDrawerCartAdded(false);
    }
  }, [menuOpen]);

  /* ---------- helpers ---------- */
  const openServices = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  }, []);

  const closeServices = useCallback(() => {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 140);
  }, []);

  const closeAll = useCallback(() => {
    setMenuOpen(false);
    setServicesOpen(false);
    setExpandedService(null);
    setDrawerCartAdded(false);
  }, []);


const openSupplierModal = useCallback(() => {
  closeAll();

  setAssociationModalOpen(false);
  setSupplierModalOpen(true);
}, [closeAll]);

const closeSupplierModal = useCallback(() => {
  setSupplierModalOpen(false);
}, []);

// ==========================================
// ASSOCIATION REGISTRATION MODAL
// ==========================================

const openAssociationModal = useCallback(() => {
  closeAll();

  setSupplierModalOpen(false);
  setAssociationModalOpen(true);
}, [closeAll]);

const closeAssociationModal = useCallback(() => {
  setAssociationModalOpen(false);
}, []);


  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    closeAll();
    if (!isUserLoggedIn()) {
      router.push(`/login?redirect=${encodeURIComponent("/quote-cart")}`);
      return;
    }
    router.push("/quote-cart");
  };

  // Reuse the existing authenticated cart API and configuration defaults.
  const handleAddServiceItem = useCallback(async (item) => {
    if (!isUserLoggedIn()) {
      closeAll();
      router.push(`/login?redirect=${encodeURIComponent("/quote-cart")}`);
      return false;
    }

    if (!item?.item_code) {
      throw new Error("Item code is missing.");
    }

    const { custom_duration_months, ...rest } = item;
    const maxVisits = Number(item.custom_max_visit);

    await addToCart([
      {
        ...rest,
        qty: 1,
        visits: Number.isFinite(maxVisits) && maxVisits > 0 ? maxVisits : 1,
        units: Number(item.custom_unit) || 1,
        selectedDuration: monthsToDurationValue(custom_duration_months),
        _base_months: Number(custom_duration_months) || 1,
        certification_selected: true,
      },
    ]);

    // Reveal the cart navigation only after the cart API succeeds.
    setDrawerCartAdded(true);
    return true;
  }, [closeAll, router]);

const handleLogout = (event) => {
  event?.preventDefault?.();

  closeAll();

  clearAuth();

  setUser(null);
  setIsLoggedIn(false);

  router.replace("/");
  router.refresh();
};
  const loginHref = `/login?redirect=${encodeURIComponent("/quote-cart")}`;

  const isActive = (path) => {
    if (!pathname) return false;
    if (path === "/") return pathname === "/";
    return pathname === path || pathname.startsWith(path + "/");
  };

  const isCartActive = pathname === "/quote-cart";
  const isLoginActive = pathname === "/login";

  const navClass = (path) =>
    `an__cta an__cta--nav ${isActive(path) ? "" : "an__cta--ghost"}`;

  /* ---------- logo ---------- */
  const Logo = ({ className = "" }) => (
    <Link
      href="/"
      className={`an__logo ${className}`}
      onClick={() => { closeAll(); scrollToTop(); }}
      aria-label="AMC Services Private Limited — Home"
    >
      <Image
        src="/logo.png"
        alt="AMC Services Private Limited"
        width={320}
        height={80}
        priority
        className="an__logoImg"
      />
    </Link>
  );

  /* ---------- mobile drawer ---------- */
  const mobileDrawer = (
    <div className={`an-drawer ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
      <button className="an-drawer__overlay" onClick={closeAll} aria-label="Close navigation" tabIndex={menuOpen ? 0 : -1} />
      <aside className="an-drawer__panel" role="dialog" aria-modal="true" aria-label="Main navigation" inert={!menuOpen ? true : undefined}>
        <div className="an-drawer__head">
          <Link href={isLoggedIn ? "/my-account?tab=dashboard" : loginHref} onClick={closeAll}>
            <UserCircle size={26} /> Hello, {isLoggedIn ? user?.name || "Customer" : "Sign in"}
          </Link>
          <button type="button" onClick={closeAll} aria-label="Close menu"><X size={26}/></button>
        </div>
        <div className="an-drawer__body">
          <section><h3>Explore AMC</h3>
            <Link href="/" onClick={closeAll}>Home</Link>
            <Link href="/about-us" onClick={closeAll}>About Us</Link>
            <SmartLink href="https://www.liaisonbank.com/projects" external onClick={closeAll}>Our Projects <ChevronRight size={17}/></SmartLink>
          </section>
          <section><h3>Shop by Service</h3>
            <Link href="/services" onClick={closeAll}>All Services <ChevronRight size={17}/></Link>
            {services.map((service) => {
              const Icon = serviceIcon(service.name);
              const isExpanded = expandedService === service.slug;
              const panelId = `an-service-panel-${service.slug}`;

              return (
                <div
                  key={service.slug}
                  className={`an-service-accordion ${isExpanded ? "is-expanded" : ""}`}
                >
                  <button
                    type="button"
                    className={`an-service-trigger ${isExpanded ? "is-active" : ""}`}
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() =>
                      setExpandedService((previous) =>
                        previous === service.slug ? null : service.slug
                      )
                    }
                  >
                    <Icon size={19} aria-hidden="true" />
                    <span>{service.name}</span>
                    <ChevronDown
                      size={17}
                      className="an-service-chevron"
                      aria-hidden="true"
                    />
                  </button>

                  <div id={panelId} hidden={!isExpanded}>
                    {menuOpen && isExpanded && (
                      <NavbarServiceItems
                        key={service.slug}
                        service={service}
                        onAdd={handleAddServiceItem}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </section>
          <section><h3>Business & Partnerships</h3>
            <button type="button" onClick={openSupplierModal}>Register as Supplier <ChevronRight size={17}/></button>
            <button type="button" onClick={openAssociationModal}>Association Registration <ChevronRight size={17}/></button>
          </section>
          <section><h3>My Account</h3>
            <a href="/quote-cart" onClick={handleCartClick}>Quote Cart <ChevronRight size={17}/></a>
            {isLoggedIn ? <>{[["dashboard","My Dashboard"],["profile","My Profile"],["quotations","Quotation History"],["payments","Payment History"],["contracts","My AMC Services"],["invoices","Invoices & Receipts"]].map(([tab,label]) => <Link key={tab} href={`/my-account?tab=${tab}`} onClick={closeAll}>{label}<ChevronRight size={17}/></Link>)}<button type="button" onClick={handleLogout}>Logout</button></> : <Link href={loginHref} onClick={closeAll}>Sign in</Link>}
          </section>
        </div>

        {/* Fixed drawer footer: stays visible while services scroll. */}
        {drawerCartAdded && (
          <footer className="an-drawer__cartFooter">
            <button
              type="button"
              className="an-drawer__viewCart"
              onClick={handleCartClick}
            >
              <ShoppingCart size={20} aria-hidden="true" />
              <span>Done · View Quote Cart</span>
              <ChevronRight size={19} aria-hidden="true" />
            </button>
          </footer>
        )}
      </aside>
    </div>
  );

  return (
    <>
      <header
        className={[
          "an",
          scrolled ? "an--scrolled" : "",
          hidden && !menuOpen ? "an--hidden" : "",
          menuOpen ? "an--menuOpen" : "",
        ].filter(Boolean).join(" ")}
      >
        <div className="an__inner">
          <button type="button" className="an__menuTrigger" aria-label="Open navigation" aria-expanded={menuOpen} onClick={() => { setSearchOpen(false); setMenuOpen(true); }}><Menu size={26}/></button>
          <Logo />
          <form className="an__search" ref={searchRef} role="search" onSubmit={e => {
            e.preventDefault();
            if (matches.length === 1 && query.trim()) { router.push(matches[0].href); setSearchOpen(false); }
            else setSearchOpen(true);
          }}>
            <button type="submit" aria-label="Search services"><Search size={21} /></button>
            <input aria-label="Search AMC services" placeholder="Search for AMC services..." value={query} onFocus={() => setSearchOpen(true)} onChange={e => { setQuery(e.target.value); setSearchOpen(true); }} />
            {query && <button type="button" aria-label="Clear search" onClick={() => setQuery("")}><X size={17}/></button>}
            {searchOpen && <div className="an__searchResults">
              <strong>{query.trim() ? "Search results" : "Explore services"}</strong>
              {matches.slice(0, 8).map(s => <Link key={s.slug} href={s.href} onClick={() => { setSearchOpen(false); setQuery(""); closeAll(); }}><Search size={15}/>{s.name}</Link>)}
              {!matches.length && <p>No matching services available.</p>}
              <Link href="/services" onClick={() => setSearchOpen(false)}>View all services</Link>
            </div>}
          </form>


          <div className="an__right">
            <button
  type="button"
  className={`an__cta an__supplierBtn ${supplierModalOpen ? "" : "an__cta--ghost"}`}
  onClick={openSupplierModal}
  aria-haspopup="dialog"
  aria-expanded={supplierModalOpen}
  aria-label="Register as Supplier"
>
  <svg
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect
      x="3"
      y="7"
      width="18"
      height="14"
      rx="2"
    />

    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />

    <path d="M3 13h18" />
    <path d="M12 11v4" />
  </svg>

  <span className="an__ctaText">
    Register as Supplier
  </span>
</button>

{/* ASSOCIATION REGISTRATION BUTTON */}

<button
  type="button"
  className={`an__cta an__associationBtn ${associationModalOpen ? "" : "an__cta--ghost"}`}
  onClick={openAssociationModal}
  aria-haspopup="dialog"
  aria-expanded={associationModalOpen}
  aria-label="Association Registration"
>
  <svg
    className="an__ctaIcon"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />

    <circle cx="9" cy="7" r="4" />

    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />

    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>

  <span className="an__ctaText">
    Association Registration
  </span>
</button>


            <a
              href="/quote-cart"
              className={`an__cta ${isCartActive ? "" : "an__cta--ghost"}`}
              onClick={handleCartClick}
              aria-label="Quote Cart"
            >
              <svg
                className="an__ctaIcon"
                width="16" height="16" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="1.8"
                strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              <span className="an__ctaText">Quote Cart</span>
              <span className="an__ctaArrow" aria-hidden="true">↗</span>
            </a>

{/* ==========================================
    USER ACCOUNT / SIGN IN
========================================== */}

            {authReady && (isLoggedIn ? (
              <>
                <div className="an__desktopAccount">
                  <AccountDropdown user={user || {}} onLogout={handleLogout} />
                </div>
                <Link href="/my-account?tab=dashboard" className="an__mobileAccount" aria-label="My Account" onClick={closeAll}>
                  {`${user?.name?.[0] || ""}${user?.lastName?.[0] || ""}`.toUpperCase() || "U"}
                </Link>
              </>
            ) : (
              <Link href={loginHref} className={`an__cta ${isLoginActive ? "" : "an__cta--ghost"}`} aria-label="Sign in">
                <svg className="an__ctaIcon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span className="an__ctaText">Sign in</span>
                <span className="an__ctaArrow" aria-hidden="true">↗</span>
              </Link>
            ))}


          </div>
        </div>

      </header>

        {mounted &&
        createPortal(
          mobileDrawer,
          document.body
        )}

      {/* SUPPLIER REGISTRATION MODAL */}

      <SupplierRegistration
        open={supplierModalOpen}
        onClose={closeSupplierModal}
        services={services}
      />

      {/* ASSOCIATION REGISTRATION MODAL */}

      <AssociationRegistration
        open={associationModalOpen}
        onClose={closeAssociationModal}
      />

    </>
  );
}
 