"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  User,
  Briefcase,
  Sparkles,
  Layers,
  Code2,
  GitBranch,
  HelpCircle,
  Mail,
  Menu,
  X,
  BookOpen,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useDict } from "@/i18n/LocaleProvider";
import type { Dict } from "@/i18n/dict";
import { LanguageSwitcher } from "./LanguageSwitcher";

type NavKey = keyof Dict["nav"];

const DESKTOP_LINKS: { key: NavKey; href: string }[] = [
  { key: "about", href: "/about" },
  { key: "projects", href: "/projects" },
  { key: "caseStudies", href: "/case-studies" },
  { key: "services", href: "/services" },
  { key: "articles", href: "/articles" },
  { key: "contact", href: "/contact" },
];

const MOBILE_LINKS: { key: NavKey; href: string; icon: typeof Sparkles }[] = [
  { key: "home", href: "/", icon: Sparkles },
  { key: "about", href: "/about", icon: User },
  { key: "projects", href: "/projects", icon: Briefcase },
  { key: "caseStudies", href: "/case-studies", icon: Sparkles },
  { key: "services", href: "/services", icon: Layers },
  { key: "articles", href: "/articles", icon: BookOpen },
  { key: "experience", href: "/experience", icon: GitBranch },
  { key: "skills", href: "/skills", icon: Code2 },
  { key: "process", href: "/#process", icon: Layers },
  { key: "faq", href: "/#faq", icon: HelpCircle },
  { key: "contact", href: "/contact", icon: Mail },
];

export function Navbar() {
  const pathname = usePathname();
  const t = useDict();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="relative z-50">
      {/* Desktop Navbar */}
      <div className={`glass-nav fixed top-0 hidden w-full transition-[background-color,box-shadow] duration-300 lg:block ${scrolled ? "!bg-[#07090d]/85 shadow-[0_12px_40px_rgba(0,0,0,0.5)]" : ""}`}>
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-5 lg:px-10 2xl:px-32">
          <p className={`dm-sans whitespace-nowrap font-bold tracking-wide text-white transition-all duration-300 ${scrolled ? "py-3.5 text-xl lg:text-2xl" : "py-5 text-2xl lg:text-[28px]"}`}>
            <Link href="/" className="transition-opacity hover:opacity-90">
              {t.nav.brand}
            </Link>
          </p>

          <nav
            aria-label={t.nav.mainNav}
            className="flex items-center gap-5 xl:gap-8"
          >
            {DESKTOP_LINKS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));

              return (
                <div key={item.href} className={`group relative transition-all duration-300 ${scrolled ? "py-4" : "py-6"}`}>
                  <Link
                    href={item.href}
                    className={`whitespace-nowrap text-[15px] transition-colors xl:text-lg ${
                      isActive ? "font-semibold text-white" : "text-white/85 hover:text-white"
                    }`}
                  >
                    {t.nav[item.key]}
                  </Link>
                  <span
                    className={`absolute -bottom-[1px] left-0 h-[2px] rounded-full bg-accent transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </div>
              );
            })}

            <LanguageSwitcher compact />
            <a
              href={PROFILE.gmailCompose}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.nav.hireMeAria}
              className="btn-primary inline-flex items-center justify-center whitespace-nowrap rounded-full px-6 py-2.5 text-sm font-bold transition duration-300 hover:-translate-y-0.5 lg:text-base"
            >
              {t.nav.hireMe}
            </a>
          </nav>
        </div>
      </div>

      {/* Mobile Top Bar */}
      <div className="glass-nav fixed top-0 flex w-full items-center justify-between border-b border-white/10 px-4 py-3.5 lg:hidden">
        <p className="dm-sans text-lg font-bold tracking-wide text-white">
          <Link href="/">{t.nav.brand}</Link>
        </p>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.gmailCompose}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.nav.hireMeAria}
            className="btn-primary rounded-full px-3.5 py-1.5 text-xs font-bold"
          >
            {t.nav.hireMe}
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label={t.nav.openMenu}
            aria-expanded={mobileOpen}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white/15 p-2 text-white shadow-md outline-none transition hover:bg-white/25 focus-visible:ring focus-visible:ring-white/30 active:scale-95"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Drawer */}
      <aside
        aria-label={t.nav.mobileNav}
        className={`fixed left-0 top-0 z-50 h-full w-72 rtl:left-auto rtl:right-0 rtl:border-l rtl:border-r-0 overflow-y-auto border-r border-white/10 bg-[#0b0e13]/90 backdrop-blur-xl shadow-[0_8px_40px_rgba(0,0,0,0.5)] transition-transform duration-300 lg:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full rtl:translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
          <span className="dm-sans font-semibold text-white">{t.nav.brand}</span>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label={t.nav.closeMenu}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white/15 p-2 text-white shadow-md outline-none transition hover:bg-white/25 focus-visible:ring focus-visible:ring-white/30"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="border-b border-white/10 px-4 py-3">
          <LanguageSwitcher />
        </div>

        <nav aria-label={t.nav.mobileNav} className="space-y-2 p-4">
          {MOBILE_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="group flex min-h-[44px] w-full items-center gap-3 rounded-full bg-black/30 px-4 py-3 text-white/90 shadow-md transition hover:bg-white/15"
              >
                <Icon className="h-5 w-5 shrink-0 text-white/80" aria-hidden="true" />
                <span className="truncate text-sm font-medium">{t.nav[item.key]}</span>
              </Link>
            );
          })}

          <div className="pt-3">
            <a
              href={PROFILE.links.upwork}
              target="_blank"
              rel="noopener noreferrer me"
              className="glass-pill-btn flex min-h-[44px] w-full items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold text-white"
            >
              {t.cta.upwork}
            </a>
          </div>
        </nav>
      </aside>
    </header>
  );
}
