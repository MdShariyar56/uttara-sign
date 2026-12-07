
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

import {
  Menu,
  X,
  Sun,
  Moon,
  ChevronDown,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    home: "Home",
    services: "Services",
    ourServices: "Our Services",
    viewAll: "View All",
    allServices: "All Services",
    faq: "FAQ",
    getQuote: "Get a Quote",
    whatsapp: "WhatsApp",
    toggleTheme: "Toggle dark and light mode",
    toggleMobileTheme: "Toggle theme",
    toggleMobileMenu: "Toggle mobile menu",
    whatsappAria: "Chat with Uttara Sign on WhatsApp",
    navigation: [
      { name: "Home", href: "/" },
      { name: "Projects", href: "/projects" },
      { name: "About", href: "/about" },
      { name: "Contact", href: "/contact" },
    ],
    servicesList: [
      { name: "3D Channel Letters", slug: "3d-channel-letter-signs" },
      { name: "LED Signage", slug: "led-signage" },
      { name: "Acrylic Signage", slug: "acrylic-signage" },
      { name: "Stainless Steel Letters", slug: "stainless-steel-letters" },
      { name: "ACP Branding", slug: "acp-branding" },
      { name: "Shopfront Signage", slug: "shopfront-signage" },
      { name: "Office & Reception Signs", slug: "office-reception-signs" },
      {
        name: "Digital Printing & Banners",
        slug: "digital-printing-banners",
      },
      { name: "Pylon & Outdoor Signs", slug: "pylon-outdoor-signs" },
    ],
  },

  বাংলা: {
    home: "হোম",
    services: "সেবাসমূহ",
    ourServices: "আমাদের সেবাসমূহ",
    viewAll: "সব দেখুন",
    allServices: "সব সেবা",
    faq: "সাধারণ জিজ্ঞাসা",
    getQuote: "কোটেশন নিন",
    whatsapp: "হোয়াটসঅ্যাপ",
    toggleTheme: "ডার্ক ও লাইট মোড পরিবর্তন করুন",
    toggleMobileTheme: "থিম পরিবর্তন করুন",
    toggleMobileMenu: "মোবাইল মেনু খুলুন বা বন্ধ করুন",
    whatsappAria: "হোয়াটসঅ্যাপে উত্তরা সাইনের সাথে কথা বলুন",
    navigation: [
      { name: "হোম", href: "/" },
      { name: "প্রজেক্ট", href: "/projects" },
      { name: "আমাদের সম্পর্কে", href: "/about" },
      { name: "যোগাযোগ", href: "/contact" },
    ],
    servicesList: [
      { name: "থ্রিডি চ্যানেল লেটারস", slug: "3d-channel-letter-signs" },
      { name: "এলইডি সাইনেজ", slug: "led-signage" },
      { name: "অ্যাক্রিলিক সাইনেজ", slug: "acrylic-signage" },
      {
        name: "স্টেইনলেস স্টিল লেটারস",
        slug: "stainless-steel-letters",
      },
      { name: "এসিপি ব্র্যান্ডিং", slug: "acp-branding" },
      { name: "শপফ্রন্ট সাইনেজ", slug: "shopfront-signage" },
      {
        name: "অফিস ও রিসিপশন সাইনস",
        slug: "office-reception-signs",
      },
      {
        name: "ডিজিটাল প্রিন্টিং ও ব্যানার",
        slug: "digital-printing-banners",
      },
      { name: "পাইলন ও আউটডোর সাইনস", slug: "pylon-outdoor-signs" },
    ],
  },
};

function readSavedLanguage() {
  if (typeof window === "undefined") return null;

  try {
    const fromStorage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);

    if (fromStorage === "EN" || fromStorage === "বাংলা") {
      return fromStorage;
    }
  } catch {
    // Ignore storage access errors
  }

  try {
    const match = document.cookie
      .split("; ")
      .find((row) => row.startsWith(`${LANGUAGE_STORAGE_KEY}=`));

    if (match) {
      const value = decodeURIComponent(match.split("=")[1]);

      if (value === "EN" || value === "বাংলা") {
        return value;
      }
    }
  } catch {
    // Ignore cookie access errors
  }

  return null;
}

function persistLanguage(lang) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // Ignore storage access errors
  }

  try {
    const maxAge = 60 * 60 * 24 * 365;

    document.cookie = `${LANGUAGE_STORAGE_KEY}=${encodeURIComponent(
      lang
    )}; path=/; max-age=${maxAge}; SameSite=Lax`;
  } catch {
    // Ignore cookie access errors
  }
}

export default function Navbar() {
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [hamburgerHovered, setHamburgerHovered] = useState(false);
  const [theme, setTheme] = useState("light");
  const [language, setLanguage] = useState("EN");

  // Initialize saved theme and language
  useEffect(() => {
    const savedTheme = localStorage.getItem("uttara-theme");

    const initialTheme =
      savedTheme ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light");

    setTheme(initialTheme);

    document.documentElement.classList.toggle(
      "dark",
      initialTheme === "dark"
    );

    const savedLang = readSavedLanguage();
    const resolvedLang = savedLang || "EN";

    setLanguage(resolvedLang);
    persistLanguage(resolvedLang);

    window.dispatchEvent(
      new CustomEvent("uttara-language-change", {
        detail: resolvedLang,
      })
    );

    const handleExternalLangChange = (event) => {
      const nextLang = event?.detail;

      if (nextLang === "EN" || nextLang === "বাংলা") {
        setLanguage(nextLang);
        persistLanguage(nextLang);
      }
    };

    const handleStorageChange = (event) => {
      if (
        event.key === LANGUAGE_STORAGE_KEY &&
        (event.newValue === "EN" || event.newValue === "বাংলা")
      ) {
        setLanguage(event.newValue);

        window.dispatchEvent(
          new CustomEvent("uttara-language-change", {
            detail: event.newValue,
          })
        );
      }
    };

    window.addEventListener(
      "uttara-language-change",
      handleExternalLangChange
    );

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener(
        "uttara-language-change",
        handleExternalLangChange
      );

      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const t = content[language] || content.EN;

  // Toggle global theme
  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";

    setTheme(newTheme);

    document.documentElement.classList.toggle(
      "dark",
      newTheme === "dark"
    );

    localStorage.setItem("uttara-theme", newTheme);
  };

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setHamburgerHovered(false);
  };

  const handleGoHome = (e) => {
    closeMobileMenu();

    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    persistLanguage(lang);

    window.dispatchEvent(
      new CustomEvent("uttara-language-change", {
        detail: lang,
      })
    );
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full cursor-default">
      <div
        className="border-b backdrop-blur-xl"
        style={{
          background: "var(--nav-bg)",
          borderColor: "var(--border)",
        }}
      >
        <nav className="mx-auto flex h-[82px] max-w-[1440px] items-center justify-between px-4 sm:px-6 md:px-8 xl:px-12">
          {/* Logo */}
          <Link
            href="/"
            aria-label="Go to homepage"
            onClick={handleGoHome}
            className="flex shrink-0 cursor-pointer items-center rounded-lg px-2 py-1.5 transition-all duration-300 ease-out hover:scale-[1.02] hover:bg-[#E63946]/10 active:scale-[0.98]"
          >
            <Image
              src={
                theme === "dark"
                  ? "/uttara-sign-logo-dark-hd.webp"
                  : "/uttara-sign-logo-light-hd.webp"
              }
              alt="Uttara Sign"
              width={141}
              height={38}
              priority
              className="h-auto w-[124px] object-contain sm:w-[141px]"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-2 lg:flex xl:gap-4">
            <Link
              href="/"
              onClick={handleGoHome}
              className="cursor-pointer rounded-lg px-3.5 py-2 text-sm font-semibold transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#E63946]/10 hover:text-[#E63946]"
              style={{ color: "var(--foreground)" }}
            >
              {t.home}
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                className="flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#E63946]/10 hover:text-[#E63946]"
                style={{ color: "var(--foreground)" }}
                aria-expanded={servicesOpen}
              >
                <span>{t.services}</span>

                <ChevronDown
                  size={15}
                  className={`transition-transform duration-300 ease-out ${
                    servicesOpen ? "rotate-180 text-[#E63946]" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{
                      duration: 0.2,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute left-1/2 top-full w-[310px] -translate-x-1/2 pt-2.5"
                  >
                    <div
                      className="rounded-xl border p-2.5 shadow-2xl"
                      style={{
                        background: "var(--background)",
                        borderColor: "var(--border)",
                      }}
                    >
                      <div
                        className="mb-1.5 flex items-center justify-between border-b px-3 py-2"
                        style={{ borderColor: "var(--border)" }}
                      >
                        <span
                          className="text-xs font-bold uppercase tracking-widest"
                          style={{ color: "var(--muted)" }}
                        >
                          {t.ourServices}
                        </span>

                        <Link
                          href="/services"
                          onClick={() => setServicesOpen(false)}
                          className="inline-flex cursor-pointer items-center gap-0.5 rounded-md px-2 py-1 text-xs font-semibold text-[#E63946] transition-all duration-200 hover:translate-x-0.5 hover:bg-[#E63946]/10"
                        >
                          <span>{t.viewAll}</span>
                          <ArrowUpRight size={13} />
                        </Link>
                      </div>

                      <div className="grid grid-cols-1 gap-0.5">
                        {t.servicesList.map((service) => (
                          <Link
                            key={service.slug}
                            href={`/services/${service.slug}`}
                            onClick={() => setServicesOpen(false)}
                            className="group flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm transition-all duration-200 hover:translate-x-1 hover:bg-[#E63946]/10 hover:text-[#E63946]"
                            style={{ color: "var(--foreground)" }}
                          >
                            <span>{service.name}</span>

                            <ArrowUpRight
                              size={14}
                              className="-translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                            />
                          </Link>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Other Navigation Links */}
            {t.navigation.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="cursor-pointer rounded-lg px-3.5 py-2 text-sm font-semibold transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#E63946]/10 hover:text-[#E63946]"
                style={{ color: "var(--foreground)" }}
              >
                {item.name}
              </Link>
            ))}

            {/* FAQ */}
            <Link
              href="/faq"
              className="cursor-pointer rounded-lg px-3.5 py-2 text-sm font-semibold transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#E63946]/10 hover:text-[#E63946]"
              style={{ color: "var(--foreground)" }}
            >
              {t.faq}
            </Link>
          </div>

          {/* Right Actions */}
          <div className="hidden items-center gap-3 lg:flex xl:gap-4">
            {/* Language */}
            <div className="join">
              {["EN", "বাংলা"].map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => handleLanguageChange(lang)}
                  className={`btn btn-sm join-item cursor-pointer border transition-all duration-200 hover:-translate-y-[1px] active:scale-95 ${
                    language === lang
                      ? "border-[#E63946] bg-[#E63946] text-white hover:bg-[#E63946]/90"
                      : "border-[var(--border)] bg-transparent text-[var(--foreground)] hover:bg-[#E63946]/10"
                  }`}
                  aria-pressed={language === lang}
                >
                  {lang}
                </button>
              ))}
            </div>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={t.toggleTheme}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-all duration-200 hover:-translate-y-[1px] hover:scale-105 hover:border-[#E63946] hover:bg-[#E63946]/10 hover:text-[#E63946] active:scale-95"
              style={{
                borderColor: "var(--border)",
                color: "var(--foreground)",
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ opacity: 0, rotate: -60, scale: 0.5 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 60, scale: 0.5 }}
                  transition={{ duration: 0.2 }}
                >
                  {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                </motion.span>
              </AnimatePresence>
            </button>

            {/* WhatsApp */}
            <a
              href="https://wa.me/8801781681828"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.whatsappAria}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-all duration-200 hover:-translate-y-[1px] hover:scale-105 hover:border-[#25D366] hover:bg-[#E63946]/10 hover:text-[#25D366] active:scale-95"
              style={{
                borderColor: "var(--border)",
                color: "var(--foreground)",
              }}
            >
              <MessageCircle size={19} />
            </a>

            {/* Quote CTA */}
            <Link
              href="/get-a-quote"
              className="group flex cursor-pointer items-center gap-2 rounded-md bg-[#E63946] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 ease-out hover:-translate-y-[1px] hover:bg-[#c92e3a] hover:shadow-lg hover:shadow-[#E63946]/20 active:scale-[0.98]"
            >
              <span>{t.getQuote}</span>

              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          {/* Mobile & Tablet Actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={t.toggleMobileTheme}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-all duration-200 hover:scale-105 hover:border-[#E63946] hover:bg-[#E63946]/10 hover:text-[#E63946] active:scale-95"
              style={{
                borderColor: "var(--border)",
                color: "var(--foreground)",
              }}
            >
              {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            {/* Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              onMouseEnter={() => setHamburgerHovered(true)}
              onMouseLeave={() => setHamburgerHovered(false)}
              aria-label={t.toggleMobileMenu}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-all duration-200 hover:scale-105 hover:border-[#E63946] hover:bg-[#E63946]/10 hover:text-[#E63946] active:scale-95"
              style={{
                borderColor: "var(--border)",
                color: "var(--foreground)",
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                    transition={{ duration: 0.18 }}
                  >
                    <X size={22} />
                  </motion.span>
                ) : hamburgerHovered ? (
                  <motion.span
                    key="hover-arrow"
                    initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                    transition={{ duration: 0.18 }}
                  >
                    <ArrowUpRight size={22} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Menu size={22} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile & Tablet Dropdown Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{
              duration: 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="overflow-hidden border-b shadow-xl lg:hidden"
            style={{
              background: "var(--background)",
              borderColor: "var(--border)",
            }}
          >
            <div className="max-h-[calc(100vh-82px)] space-y-1 overflow-y-auto px-4 py-4 sm:px-6">
              <Link
                href="/"
                onClick={handleGoHome}
                className="block cursor-pointer rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-200 hover:translate-x-1 hover:bg-[#E63946]/10 hover:text-[#E63946]"
                style={{ color: "var(--foreground)" }}
              >
                {t.home}
              </Link>

              {/* Mobile Services Dropdown */}
              <div
                onMouseEnter={() => setMobileServicesOpen(true)}
                onMouseLeave={() => setMobileServicesOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  aria-expanded={mobileServicesOpen}
                  className="flex w-full cursor-pointer items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-200 hover:bg-[#E63946]/10 hover:text-[#E63946]"
                  style={{ color: "var(--foreground)" }}
                >
                  <span>{t.services}</span>

                  <ChevronDown
                    size={17}
                    className={`transition-transform duration-300 ease-out ${
                      mobileServicesOpen
                        ? "rotate-180 text-[#E63946]"
                        : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.24,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <div
                        className="mt-1 space-y-0.5 rounded-xl border p-2 sm:ml-3"
                        style={{
                          background: "var(--nav-bg)",
                          borderColor: "var(--border)",
                        }}
                      >
                        <Link
                          href="/services"
                          onClick={closeMobileMenu}
                          className="flex cursor-pointer items-center justify-between rounded-lg px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#E63946] transition-all duration-200 hover:bg-[#E63946]/10"
                        >
                          <span>{t.allServices}</span>
                          <ArrowUpRight size={14} />
                        </Link>

                        {t.servicesList.map((service) => (
                          <Link
                            key={service.slug}
                            href={`/services/${service.slug}`}
                            onClick={closeMobileMenu}
                            className="group flex cursor-pointer items-center justify-between rounded-lg px-3.5 py-2.5 text-sm transition-all duration-200 hover:translate-x-1 hover:bg-[#E63946]/10 hover:text-[#E63946]"
                            style={{ color: "var(--foreground)" }}
                          >
                            <span>{service.name}</span>

                            <ArrowUpRight
                              size={14}
                              className="opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                            />
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Other Mobile Navigation Links */}
              {t.navigation.slice(1).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMobileMenu}
                  className="block cursor-pointer rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-200 hover:translate-x-1 hover:bg-[#E63946]/10 hover:text-[#E63946]"
                  style={{ color: "var(--foreground)" }}
                >
                  {item.name}
                </Link>
              ))}

              {/* Mobile FAQ */}
              <Link
                href="/faq"
                onClick={closeMobileMenu}
                className="block cursor-pointer rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-200 hover:translate-x-1 hover:bg-[#E63946]/10 hover:text-[#E63946]"
                style={{ color: "var(--foreground)" }}
              >
                {t.faq}
              </Link>

              <div
                className="my-3 border-t"
                style={{ borderColor: "var(--border)" }}
              />

              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2">
                {/* Mobile Language */}
                <div className="join">
                  {["EN", "বাংলা"].map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => handleLanguageChange(lang)}
                      className={`btn btn-sm join-item cursor-pointer border transition-all duration-200 hover:-translate-y-[1px] active:scale-95 ${
                        language === lang
                          ? "border-[#E63946] bg-[#E63946] text-white hover:bg-[#E63946]/90"
                          : "border-[var(--border)] bg-transparent text-[var(--foreground)] hover:bg-[#E63946]/10"
                      }`}
                      aria-pressed={language === lang}
                    >
                      {lang}
                    </button>
                  ))}
                </div>

                {/* Mobile WhatsApp */}
                <a
                  href="https://wa.me/8801781681828"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-[#25D366] transition-all duration-200 hover:translate-x-0.5 hover:bg-[#E63946]/10"
                >
                  <MessageCircle size={18} />
                  <span>{t.whatsapp}</span>
                </a>
              </div>

              {/* Mobile Quote CTA */}
              <Link
                href="/get-a-quote"
                onClick={closeMobileMenu}
                className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#E63946] px-5 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#c92e3a] active:scale-[0.98]"
              >
                <span>{t.getQuote}</span>
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
