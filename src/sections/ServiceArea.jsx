"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  MapPin,
  Globe2,
  Truck,
  ArrowUpRight,
  Navigation,
  CheckCircle2,
} from "lucide-react";

const content = {
  EN: {
    eyebrow: "Our Service Area",
    headingLine1: "Serving Businesses",
    headingHighlight: "Across Bangladesh.",
    description:
      "From Dhaka to businesses nationwide, Uttara Sign welcomes inquiries for professional signage solutions. Our site visits and installation are Dhaka-focused, with outside-Dhaka projects assessed individually.",
    locationTag: "Our Location",
    locationTitle: "Uttara, Dhaka",
    locationAddress: "Uttara Sector 15, Near Metro Center, Dhaka, Bangladesh",
    primaryCta: "Check Your Project",
    secondaryCta: "WhatsApp Us",
    panelTag: "Coverage Information",
    panelTitle: "Where We Serve",
    panelSubtitle: "Clear service information for every project location.",
    bottomLabel: "Based in Uttara, Dhaka, Bangladesh",
    coverage: [
      {
        icon: MapPin,
        title: "Dhaka-Focused Service",
        description:
          "Site visits, project consultation and installation are primarily focused on Dhaka.",
      },
      {
        icon: Globe2,
        title: "Nationwide Inquiries",
        description:
          "Businesses and organizations across Bangladesh are welcome to discuss their signage requirements.",
      },
      {
        icon: Truck,
        title: "Outside-Dhaka Projects",
        description:
          "Delivery and installation outside Dhaka are confirmed according to individual project requirements.",
      },
    ],
  },
  বাংলা: {
    eyebrow: "আমাদের সেবার এলাকা",
    headingLine1: "সারা বাংলাদেশের ব্যবসায়ীদের",
    headingHighlight: "সেবায় নিয়োজিত।",
    description:
      "ঢাকা থেকে শুরু করে দেশব্যাপী বিভিন্ন প্রতিষ্ঠানের প্রফেশনাল সাইনেজ চাহিদায় উত্তরা সাইন inquiry গ্রহণ করে। আমাদের সাইট ভিজিট ও ইনস্টলেশন ঢাকা-কেন্দ্রিক এবং ঢাকার বাইরের প্রজেক্টগুলো আলাদাভাবে যাচাই করে নেওয়া হয়।",
    locationTag: "আমাদের অবস্থান",
    locationTitle: "উত্তরা, ঢাকা",
    locationAddress: "উত্তরা সেক্টর ১৫, মেট্রো সেন্টারের নিকটে, ঢাকা, বাংলাদেশ",
    primaryCta: "আপনার প্রজেক্ট যাচাই করুন",
    secondaryCta: "হোয়াটসঅ্যাপ করুন",
    panelTag: "কভারেজ তথ্য",
    panelTitle: "কোথায় আমরা সেবা দিই",
    panelSubtitle: "প্রতিটি প্রজেক্ট লোকেশনের জন্য স্পষ্ট সেবা তথ্য।",
    bottomLabel: "উত্তরা, ঢাকা, বাংলাদেশে অবস্থিত",
    coverage: [
      {
        icon: MapPin,
        title: "ঢাকা-কেন্দ্রিক সেবা",
        description:
          "সাইট ভিজিট, প্রজেক্ট পরামর্শ এবং ইনস্টলেশন মূলত ঢাকায় পরিচালিত হয়।",
      },
      {
        icon: Globe2,
        title: "দেশব্যাপী inquiry",
        description:
          "সারা বাংলাদেশের ব্যবসা ও প্রতিষ্ঠানগুলো তাদের সাইনেজের প্রয়োজনীয়তা নিয়ে আলোচনা করতে পারেন।",
      },
      {
        icon: Truck,
        title: "ঢাকার বাইরের প্রজেক্ট",
        description:
          "ঢাকার বাইরে ডেলিভারি ও ইনস্টলেশন প্রতিটি প্রজেক্টের চাহিদা অনুযায়ী নিশ্চিত করা হয়।",
      },
    ],
  },
};

export default function ServiceArea() {
  const [lang, setLang] = useState("EN");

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

  const t = content[lang] || content.EN;

  return (
    <section
      id="service-area"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
      style={{
        background: "var(--surface)",
        color: "var(--foreground)",
      }}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 xl:px-14">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left Content */}
          <motion.div
            key={`left-${lang}`}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#E63946]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E63946]">
                {t.eyebrow}
              </span>
            </div>

            <h2 className="max-w-[650px] text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[52px]">
              {t.headingLine1}
              <span className="block text-[#E63946]">{t.headingHighlight}</span>
            </h2>

            <p
              className="mt-6 max-w-[540px] text-sm leading-7 sm:text-base"
              style={{ color: "var(--muted)" }}
            >
              {t.description}
            </p>

            {/* Location Highlight */}
            <div
              className="mt-9 flex items-start gap-4 rounded-xl border p-5 sm:p-6"
              style={{
                background: "var(--background)",
                borderColor: "var(--border)",
              }}
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E63946]/10 text-[#E63946]">
                <MapPin size={24} />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#E63946]">
                  {t.locationTag}
                </span>

                <h3 className="mt-2 font-bold">{t.locationTitle}</h3>

                <p
                  className="mt-1 text-sm leading-6"
                  style={{ color: "var(--muted)" }}
                >
                  {t.locationAddress}
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/get-a-quote"
                className="inline-flex items-center gap-3 rounded-md bg-[#E63946] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-[#c92e3a]"
              >
                {t.primaryCta}
                <ArrowUpRight size={18} />
              </Link>

              <a
                href="https://wa.me/8801781681828"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-md border px-6 py-3.5 text-sm font-semibold transition-all hover:border-[#E63946] hover:text-[#E63946]"
                style={{ borderColor: "var(--border)" }}
              >
                {t.secondaryCta}
                <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>

          {/* Right Coverage Panel */}
          <motion.div
            key={`right-${lang}`}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative overflow-hidden rounded-2xl border p-6 sm:p-9 lg:p-10"
            style={{
              background: "var(--background)",
              borderColor: "var(--border)",
            }}
          >
            {/* Decorative Background */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#E63946]/10" />
            <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-[#E63946]/10" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E63946]">
                  {t.panelTag}
                </span>

                <Globe2 className="text-[#E63946]" size={24} />
              </div>

              <h3 className="mt-6 text-2xl font-bold sm:text-3xl">
                {t.panelTitle}
              </h3>

              <p
                className="mt-3 text-sm leading-6"
                style={{ color: "var(--muted)" }}
              >
                {t.panelSubtitle}
              </p>

              {/* Coverage Cards */}
              <div className="mt-9 space-y-4">
                {t.coverage.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={`${lang}-${item.title}`}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.45,
                        delay: index * 0.12,
                      }}
                      className="group flex items-start gap-4 rounded-xl border p-4 transition-all duration-300 hover:border-[#E63946]/50 sm:p-5"
                      style={{
                        background: "var(--surface)",
                        borderColor: "var(--border)",
                      }}
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#E63946]/10 text-[#E63946] transition-colors group-hover:bg-[#E63946] group-hover:text-white">
                        <Icon size={21} />
                      </div>

                      <div className="flex-1">
                        <h4 className="text-sm font-bold sm:text-base">
                          {item.title}
                        </h4>

                        <p
                          className="mt-2 text-xs leading-6 sm:text-sm"
                          style={{ color: "var(--muted)" }}
                        >
                          {item.description}
                        </p>
                      </div>

                      <CheckCircle2
                        size={18}
                        className="mt-1 shrink-0 text-[#E63946]"
                      />
                    </motion.div>
                  );
                })}
              </div>

              {/* Bottom Label */}
              <div
                className="mt-7 flex items-center gap-3 border-t pt-6"
                style={{ borderColor: "var(--border)" }}
              >
                <Navigation size={18} className="text-[#E63946]" />

                <span
                  className="text-xs font-medium"
                  style={{ color: "var(--muted)" }}
                >
                  {t.bottomLabel}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}