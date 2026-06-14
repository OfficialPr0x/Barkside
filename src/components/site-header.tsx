"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./logo";
import { navItems } from "@/lib/site";
import { site } from "@/lib/site";
import {
  ChevronDownIcon,
  PhoneIcon,
  MenuIcon,
  CloseIcon,
  ArrowRightIcon,
} from "./icons";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream/90 shadow-soft backdrop-blur-md"
          : "bg-cream/70 backdrop-blur-sm"
      }`}
    >
      <div className="container-page flex h-18 items-center justify-between gap-4 py-3">
        <Logo image />

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) =>
            item.children ? (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive(item.href)
                      ? "text-amber-deep"
                      : "text-pine hover:text-amber-deep"
                  }`}
                >
                  {item.label}
                  <ChevronDownIcon className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
                </Link>
                <div className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                  <div className="overflow-hidden rounded-2xl border border-line bg-cream p-2 shadow-card">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="flex flex-col gap-0.5 rounded-xl px-3 py-2.5 transition-colors hover:bg-paper"
                      >
                        <span className="text-sm font-semibold text-pine">
                          {child.label}
                        </span>
                        {child.description && (
                          <span className="text-xs text-muted">
                            {child.description}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive(item.href)
                    ? "text-amber-deep"
                    : "text-pine hover:text-amber-deep"
                }`}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={site.phoneHref}
            className="flex items-center gap-2 rounded-full bg-pine px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-forest"
          >
            <PhoneIcon className="h-4 w-4" />
            {site.phoneDisplay}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-full p-2 text-pine ring-1 ring-pine/15 lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <CloseIcon className="h-6 w-6" />
          ) : (
            <MenuIcon className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          className={`fixed inset-0 top-18 z-40 bg-pine/30 transition-opacity duration-300 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`fixed inset-x-0 top-18 z-40 max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-line bg-cream transition-transform duration-300 ${
            mobileOpen ? "translate-y-0" : "-translate-y-[120%]"
          }`}
        >
          <nav
            className="container-page flex flex-col gap-1 py-5"
            onClick={() => setMobileOpen(false)}
          >
            {navItems.map((item) => (
              <div key={item.href} className="border-b border-line/70 last:border-0">
                <Link
                  href={item.href}
                  className={`flex items-center justify-between py-3 text-base font-semibold ${
                    isActive(item.href) ? "text-amber-deep" : "text-pine"
                  }`}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="-mt-1 mb-3 flex flex-col gap-1 pl-3">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="flex items-center gap-2 rounded-lg py-2 text-sm text-muted"
                      >
                        <ArrowRightIcon className="h-3.5 w-3.5 text-moss" />
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <a
              href={site.phoneHref}
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-amber px-5 py-3 text-sm font-semibold text-white"
            >
              <PhoneIcon className="h-4 w-4" />
              Call {site.phoneDisplay}
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
