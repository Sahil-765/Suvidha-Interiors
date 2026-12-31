"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BUSINESS_INFO } from "@/data/site-data";
import { BrandMark } from "./BrandMark";

const LEFT_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
];

const SERVICE_SUBMENU = [
  { href: "/services#home-interiors", label: "Home Interiors" },
  { href: "/services#modular-kitchens", label: "Modular Kitchens" },
  { href: "/services#furniture", label: "Custom Furniture" },
  { href: "/services#turnkey", label: "Turnkey Projects" },
];

const RIGHT_LINKS = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
  { href: "/admin/login", label: "Admin" },
];

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:grid lg:grid-cols-3 lg:px-8">
        {/* Mobile menu button */}
        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center border border-hairline text-ink hover:border-brass"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Desktop left nav: Home, About Us (matching suvidhainteriors.com 3-column centered-logo layout) */}
        <nav aria-label="Primary left" className="hidden items-center gap-8 lg:flex">
          {LEFT_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                data-active={active}
                className={`nav-link-underline inline-flex min-h-[44px] items-center text-[15px] transition-colors ${
                  active ? "text-deep-brass" : "text-ink/85 hover:text-deep-brass"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Centred brand logo */}
        <div className="flex justify-center">
          <BrandMark />
        </div>

        {/* Desktop right nav: Services (with dropdown), Portfolio, Contact, Admin */}
        <nav
          aria-label="Primary right"
          className="hidden items-center justify-end gap-7 lg:flex"
        >
          {/* Services dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <div className="flex items-center">
              <Link
                href="/services"
                data-active={pathname === "/services"}
                className={`nav-link-underline inline-flex min-h-[44px] items-center gap-1 text-[15px] transition-colors ${
                  pathname === "/services"
                    ? "text-deep-brass"
                    : "text-ink/85 hover:text-deep-brass"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div
              className={`absolute left-0 top-full z-50 w-56 border border-hairline bg-white py-2 shadow-sm transition-all duration-200 ${
                servicesOpen
                  ? "pointer-events-auto translate-y-0 opacity-100"
                  : "pointer-events-none -translate-y-1 opacity-0"
              }`}
            >
              {SERVICE_SUBMENU.map((sub) => (
                <Link
                  key={sub.href}
                  href={sub.href}
                  className="flex min-h-[44px] items-center px-4 text-sm text-ink/85 transition-colors hover:bg-linen hover:text-deep-brass"
                >
                  {sub.label}
                </Link>
              ))}
            </div>
          </div>

          {RIGHT_LINKS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            const isAdmin = item.href === "/admin/login";
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  isAdmin
                    ? "inline-flex min-h-[40px] items-center border border-brass bg-linen px-3.5 text-sm font-medium text-ink transition-colors hover:bg-brass"
                    : `nav-link-underline inline-flex min-h-[44px] items-center text-[15px] transition-colors ${
                        active ? "text-deep-brass" : "text-ink/85 hover:text-deep-brass"
                      }`
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile quick call button */}
        <div className="flex items-center lg:hidden">
          <a
            href={BUSINESS_INFO.phoneHref}
            aria-label={`Call ${BUSINESS_INFO.phones[0]}`}
            className="inline-flex h-11 w-11 items-center justify-center bg-brass text-ink"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Mobile / Tablet drawer */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-hairline bg-white px-4 py-4 sm:px-6 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {LEFT_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex min-h-[44px] items-center px-2 text-base ${
                    pathname === item.href ? "font-medium text-deep-brass" : "text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/services"
                className={`flex min-h-[44px] items-center px-2 text-base ${
                  pathname === "/services" ? "font-medium text-deep-brass" : "text-ink"
                }`}
              >
                Services
              </Link>
              <ul className="ml-4 border-l border-hairline pl-3">
                {SERVICE_SUBMENU.map((sub) => (
                  <li key={sub.href}>
                    <Link
                      href={sub.href}
                      className="flex min-h-[40px] items-center text-sm text-ink/80 hover:text-deep-brass"
                    >
                      {sub.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            {RIGHT_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex min-h-[44px] items-center px-2 text-base ${
                    pathname === item.href ? "font-medium text-deep-brass" : "text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2 border-t border-hairline pt-4">
            <Link
              href="/contact#enquiry"
              className="flex min-h-[44px] items-center justify-center bg-brass px-4 text-sm font-medium text-ink"
            >
              Book consultation
            </Link>
            <a
              href={BUSINESS_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-center justify-center border border-ink/20 px-4 text-sm font-medium text-ink"
            >
              WhatsApp us
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
