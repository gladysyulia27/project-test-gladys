"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const NAV_ITEMS = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Ideas", href: "/ideas" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const lastScrollY = useRef(0);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 24);

      if (menuOpen) {
        setIsVisible(true);
        lastScrollY.current = currentY;
        return;
      }

      if (currentY <= 24) {
        setIsVisible(true);
      } else if (currentY > lastScrollY.current && currentY > 80) {
        setIsVisible(false);
      } else if (currentY < lastScrollY.current) {
        setIsVisible(true);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    firstMenuLinkRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const isActiveRoute = (href: string) => {
    if (href === "/ideas" && pathname === "/") return true;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-out ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      } ${
        isScrolled
          ? "bg-[var(--brand-primary-translucent)] backdrop-blur-md shadow-sm"
          : "bg-[var(--brand-primary)]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 md:h-[72px] lg:px-10">
        <Link
          href="/ideas"
          className="inline-flex min-h-[44px] items-center rounded-sm px-1 focus-visible:outline-white"
          aria-label="Suitmedia Ideas home"
        >
          <Image
            src="/images/suitmedia-logo.webp"
            alt="Suitmedia"
            width={125}
            height={50}
            priority
            className="h-10 w-auto brightness-0 invert md:h-11"
          />
        </Link>

        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center gap-6 lg:gap-8">
            {NAV_ITEMS.map((item) => {
              const active = isActiveRoute(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative inline-flex min-h-[44px] items-center px-1 text-[15px] text-white focus-visible:outline-white ${
                      active
                        ? "font-semibold after:absolute after:inset-x-0 after:bottom-2 after:h-[3px] after:bg-white after:content-['']"
                        : "font-normal hover:underline hover:underline-offset-8"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-md border border-white/50 px-3 text-sm font-semibold text-white transition-colors hover:bg-white/15 active:bg-white/25 focus-visible:outline-white md:hidden"
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          <svg
            width="18"
            height="18"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {menuOpen ? (
              <path d="M5 5L15 15M15 5L5 15" />
            ) : (
              <path d="M3 6H17M3 10H17M3 14H17" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="border-t border-white/20 bg-[var(--brand-primary)] px-4 pb-5 pt-2 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item, index) => {
              const active = isActiveRoute(item.href);
              return (
                <li key={item.href}>
                  <Link
                    ref={index === 0 ? firstMenuLinkRef : undefined}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-[44px] items-center justify-between rounded-md px-3 text-base text-white focus-visible:outline-white ${
                      active
                        ? "bg-black/20 font-semibold"
                        : "font-normal hover:bg-white/10 active:bg-white/20"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active ? (
                      <span className="text-xs font-medium uppercase tracking-wide">
                        Active
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
