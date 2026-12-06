"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Check,
  ArrowRight,
  Grid2X2,
  ShieldCheck,
  Award,
  Building2,
  MapPin,
} from "lucide-react";

const content = {
  EN: {
    headingTop: "Complete",
    headingHighlight: "Signage Solutions",
    headingBottom: "in Dhaka",
    description:
      "Design, manufacture and installation of all types of signage for businesses, offices, retail and events.",
    features: [
      "Custom Design & Fabrication",
      "Premium Materials",
      "Professional Installation",
      "Trusted in Dhaka",
    ],
    primaryCta: "Get a Quotation",
    secondaryCta: "View Our Work",
    stats: [
      {
        icon: Award,
        value: "10+",
        label: "Years of Experience",
      },
      {
        icon: ShieldCheck,
        value: "500+",
        label: "Projects Completed",
      },
      {
        icon: Building2,
        value: "100+",
        label: "Business Clients",
      },
      {
        icon: MapPin,
        value: "Dhaka",
        label: "& Nationwide Service",
      },
    ],
  },
  বাংলা: {
    headingTop: "ঢাকায় সম্পূর্ণ",
    headingHighlight: "সাইনএজ সলিউশনস",
    headingBottom: "",
    description:
      "ব্যবসা, অফিস, রিটেইল এবং ইভেন্টের জন্য সকল ধরনের সাইনেজের ডিজাইন, তৈরি ও ইনস্টলেশন।",
    features: [
      "কাস্টম ডিজাইন ও ফ্যাব্রিকেশন",
      "প্রিমিয়াম ম্যাটেরিয়ালস",
      "প্রফেশনাল ইনস্টলেশন",
      "ঢাকায় বিশ্বস্ত সেবা",
    ],
    primaryCta: "কোটেশন নিন",
    secondaryCta: "আমাদের কাজ দেখুন",
    stats: [
      {
        icon: Award,
        value: "১০+",
        label: "বছরের অভিজ্ঞতা",
      },
      {
        icon: ShieldCheck,
        value: "৫০০+",
        label: "সম্পন্ন প্রজেক্ট",
      },
      {
        icon: Building2,
        value: "১০০+",
        label: "বিজনেস ক্লায়েন্ট",
      },
      {
        icon: MapPin,
        value: "ঢাকা",
        label: "ও দেশব্যাপী সেবা",
      },
    ],
  },
};

export default function Hero() {
  const [lang, setLang] = useState("EN");
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem("uttara-language");
    if (savedLang === "EN" || savedLang === "বাংলা") {
      setLang(savedLang);
    }

    const handleLangChange = (event) => {
      const nextLang = event?.detail;
      if (nextLang === "EN" || nextLang === "বাংলা") {
        setLang(nextLang);
      }
    };

    const handleStorageChange = (event) => {
      if (
        event.key === "uttara-language" &&
        (event.newValue === "EN" || event.newValue === "বাংলা")
      ) {
        setLang(event.newValue);
      }
    };

    window.addEventListener("uttara-language-change", handleLangChange);
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("uttara-language-change", handleLangChange);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  useEffect(() => {
    const htmlEl = document.documentElement;

    const syncTheme = () => {
      setIsDark(htmlEl.classList.contains("dark"));
    };

    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(htmlEl, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  const t = content[lang] || content.EN;
  const heroImage = isDark
    ? "/uttara-hero-dark.webp"
    : "/uttara-hero-light.webp";

  return (
    <div className="w-full">
      {/* Main Hero Section */}
      <section
        className={`relative isolate flex min-h-[620px] items-center overflow-hidden transition-colors duration-300 lg:min-h-[calc(100svh-82px)] ${
          isDark ? "bg-[#050b14]" : "bg-[#f8fafc]"
        }`}
      >
        {/* Background Image */}
        <img
          src={heroImage}
          alt={
            isDark
              ? "Uttara Sign Illuminated Signage"
              : "Uttara Sign Daytime Signage"
          }
          className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-[76%_center] transition-opacity duration-300 lg:object-right"
        />

        {/* Theme-Based Gradient Overlay */}
        <div
          className={`pointer-events-none absolute inset-0 -z-10 transition-colors duration-300 ${
            isDark
              ? "bg-gradient-to-r from-[#050b14] via-[#050b14]/88 to-[#050b14]/35 lg:via-[#050b14]/72 lg:to-transparent"
              : "bg-gradient-to-r from-[#f8fafc] via-[#f8fafc]/96 to-[#f8fafc]/80 lg:via-[#f8fafc]/10 lg:to-[#f8fafc]/1"
          }`}
          aria-hidden="true"
        />

        <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 md:px-10 md:py-20 xl:px-14">
          <div className="max-w-[620px]">
            <motion.div
              key={lang}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Heading */}
              <h1
                className={`text-4xl font-extrabold leading-[1.08] tracking-tight transition-colors duration-300 sm:text-6xl lg:text-[66px] ${
                  isDark ? "text-white" : "text-[#0d1526]"
                }`}
              >
                {t.headingTop}
                <span className="block text-[#E63946]">{t.headingHighlight}</span>
                {t.headingBottom}
              </h1>

              {/* Description */}
              <p
                className={`mt-5 max-w-[520px] text-base leading-7 transition-colors duration-300 sm:mt-6 sm:text-lg ${
                  isDark ? "text-[#cbd5e1]" : "text-[#334155]"
                }`}
              >
                {t.description}
              </p>

              {/* Features */}
              <div className="mt-6 space-y-3">
                {t.features.map((feature, index) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: 0.15 + index * 0.08,
                    }}
                    className="flex items-center gap-3"
                  >
                    <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#E63946] text-white">
                      <Check size={12} strokeWidth={3} />
                    </span>

                    <span
                      className={`text-sm font-medium transition-colors duration-300 sm:text-base ${
                        isDark ? "text-[#e2e8f0]" : "text-[#1e293b]"
                      }`}
                    >
                      {feature}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="/get-a-quote"
                  className="group inline-flex h-12 min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border-0 bg-[#E63946] px-6 text-sm font-semibold text-white shadow-lg shadow-[#E63946]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#c92e3a] active:scale-[0.98] sm:w-auto"
                >
                  <span>{t.primaryCta}</span>
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/projects"
                  className={`group inline-flex h-12 min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border bg-transparent px-6 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] sm:w-auto ${
                    isDark
                      ? "border-white/60 text-white hover:border-white hover:bg-white/10"
                      : "border-[#0d1526]/75 text-[#0d1526] hover:border-[#0d1526] hover:bg-[#0d1526]/5"
                  }`}
                >
                  <span>{t.secondaryCta}</span>
                  <Grid2X2
                    size={17}
                    className="transition-transform duration-200 group-hover:scale-105"
                  />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bottom Stats Strip (Matches Reference Screenshot) */}
      <div
        className="w-full border-b transition-colors duration-300"
        style={{
          background: "var(--background)",
          borderColor: "var(--border)",
        }}
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-5 py-7 sm:grid-cols-2 sm:px-8 md:px-10 lg:grid-cols-4 xl:px-14">
          {t.stats.map((stat) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex items-center gap-4 rounded-xl p-2 transition-all duration-200 hover:bg-[#E63946]/5"
              >
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--foreground)",
                  }}
                >
                  <IconComponent size={22} strokeWidth={2} />
                </div>

                <div>
                  <div
                    className="text-xl font-extrabold leading-tight sm:text-2xl"
                    style={{ color: "var(--foreground)" }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-xs font-medium sm:text-sm"
                    style={{ color: "var(--muted)" }}
                  >
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}