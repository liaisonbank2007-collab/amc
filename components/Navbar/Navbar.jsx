"use client";

import React, { useEffect, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { X, Menu, UserCircle, ChevronRight, ChevronDown, ShoppingCart, Flame, Zap, Droplets, Bug, FileCheck, Wrench } from "lucide-react";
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedService, setExpandedService] = useState(null);
  const [drawerCartAdded, setDrawerCartAdded] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [user, setUser] = useState(null);

  const [authReady, setAuthReady] = useState(false);

  const [services, setServices] = useState([]);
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
    };
    onScroll();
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
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      setExpandedService(null);
      setDrawerCartAdded(false);
    }
  }, [menuOpen]);

  const closeAll = useCallback(() => {
    setMenuOpen(false);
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

  const isCartActive = pathname === "/quote-cart";
  const isLoginActive = pathname === "/login";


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
      <aside id="amc-navigation-drawer" className="an-drawer__panel" role="dialog" aria-modal="true" aria-label="Main navigation" inert={!menuOpen ? true : undefined}>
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
            <Link href="/sectors" onClick={closeAll}>Sectors</Link>
            <Link href="/locations" onClick={closeAll}>Locations</Link>
            <Link href="/articles" onClick={closeAll}>Articles</Link>
            <Link href="/contact" onClick={closeAll}>Contact Us</Link>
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
      <header className={`an ${scrolled ? "an--scrolled" : ""}`}>
        <div className="an__inner">
          <div className="an__brand">
            <button
            type="button"
            className="an__menuTrigger"
            aria-label="Open navigation"
            aria-expanded={menuOpen}
            aria-controls="amc-navigation-drawer"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={22} strokeWidth={1.8} aria-hidden="true" />
          </button>
          <Logo />
          </div>

          <nav className="an__nav" aria-label="Primary navigation">
            {[
              ["/", "Home"],
              ["/services", "Services"],
              ["/sectors", "Sectors"],
              ["/locations", "Locations"],
              ["/about-us", "About Us"],
              ["/contact", "Contact"],
            ].map(([href, label]) => {
              const active = href === "/"
                ? pathname === "/"
                : pathname === href || pathname?.startsWith(href + "/");

              return (
                <Link
                  key={href}
                  href={href}
                  onClick={closeAll}
                  className={`an__navLink ${active ? "is-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="an__right">
            <a
              href="/quote-cart"
              className="an__cta an__cart"
              onClick={handleCartClick}
              aria-label="Quote Cart"
              aria-current={isCartActive ? "page" : undefined}
            >
              <ShoppingCart size={19} strokeWidth={1.8} aria-hidden="true" />
              <span className="an__ctaText">Quote Cart</span>
            </a>

            {authReady ? (isLoggedIn ? (
              <>
                <div className="an__desktopAccount">
                  <AccountDropdown user={user || {}} onLogout={handleLogout} />
                </div>
                <Link href="/my-account?tab=dashboard" className="an__mobileAccount" aria-label="My Account" onClick={closeAll}>
                  {`${user?.name?.[0] || ""}${user?.lastName?.[0] || ""}`.toUpperCase() || "U"}
                </Link>
              </>
            ) : (
              <Link href={loginHref} className="an__cta an__signIn" aria-label="Sign in" aria-current={isLoginActive ? "page" : undefined}>
                <UserCircle size={22} strokeWidth={1.8} aria-hidden="true" />
                <span className="an__ctaText">Sign in</span>
              </Link>
            )) : <span className="an__accountPlaceholder" aria-hidden="true" />}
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
 